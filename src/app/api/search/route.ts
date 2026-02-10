import { NextRequest, NextResponse } from 'next/server';

const BROWSERACT_API_KEY = process.env.BROWSERACT_API_KEY;
const TEMPLATE_ID = "77809217106347580";
const API_BASE_URL = "https://api.browseract.com/v2/workflow";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q') || '';
  const brand = searchParams.get('brand') || '';
  const limit = searchParams.get('limit') || '20';

  if (!query) {
    return NextResponse.json({ error: 'Query required' }, { status: 400 });
  }

  if (!BROWSERACT_API_KEY) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  try {
    // Start the BrowserAct task
    const startRes = await fetch(`${API_BASE_URL}/run-task-by-template`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${BROWSERACT_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        workflow_template_id: TEMPLATE_ID,
        input_parameters: [
          { name: "KeyWords", value: query },
          { name: "Brand", value: brand },
          { name: "Maximum_date", value: limit },
          { name: "language", value: "en" }
        ]
      })
    });

    const startData = await startRes.json();
    
    if (!startData.id) {
      return NextResponse.json({ error: 'Failed to start search', details: startData }, { status: 500 });
    }

    const taskId = startData.id;

    // Poll for completion (max 3 minutes)
    const maxAttempts = 36;
    let attempts = 0;
    
    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // 5 second intervals
      
      const statusRes = await fetch(`${API_BASE_URL}/get-task-status?task_id=${taskId}`, {
        headers: { 'Authorization': `Bearer ${BROWSERACT_API_KEY}` }
      });
      
      const statusData = await statusRes.json();
      
      if (statusData.status === 'finished') {
        // Get results
        const resultRes = await fetch(`${API_BASE_URL}/get-task?task_id=${taskId}`, {
          headers: { 'Authorization': `Bearer ${BROWSERACT_API_KEY}` }
        });
        
        const resultData = await resultRes.json();
        const products = JSON.parse(resultData.output?.string || '[]');
        
        return NextResponse.json({ 
          success: true, 
          products,
          count: products.length,
          query 
        });
      }
      
      if (statusData.status === 'failed' || statusData.status === 'canceled') {
        return NextResponse.json({ error: `Task ${statusData.status}` }, { status: 500 });
      }
      
      attempts++;
    }

    return NextResponse.json({ error: 'Search timed out' }, { status: 504 });

  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}
