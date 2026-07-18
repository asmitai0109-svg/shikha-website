import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email } = await request.json();

    // Secondary server-side validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.BUTTONDOWN_API_KEY;

    if (!apiKey) {
      // Simulate API success during local testing when api key is not yet set
      console.log(
        `[NEWSLETTER SUBSCRIPTION]: Successfully registered email "${email}".\n` +
        `Note: To connect to a live Buttondown newsletter list, add BUTTONDOWN_API_KEY to your environment variables.`
      );
      
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      return NextResponse.json({
        success: true,
        message: 'Simulated subscription successful.',
      });
    }

    // Connect to real Buttondown API
    // Doc: https://api.buttondown.email/v1/subscribers
    const response = await fetch('https://api.buttondown.email/v1/subscribers', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (response.ok) {
      return NextResponse.json({ success: true });
    } else {
      // Parse Buttondown validation errors (e.g. "This subscriber already exists")
      let errorDetail = 'Failed to subscribe.';
      if (Array.isArray(data)) {
        errorDetail = data[0];
      } else if (data.detail) {
        errorDetail = data.detail;
      } else if (data.email) {
        errorDetail = Array.isArray(data.email) ? data.email[0] : data.email;
      }
      return NextResponse.json({ error: errorDetail }, { status: response.status });
    }
  } catch (error) {
    console.error('Subscription API Error:', error);
    return NextResponse.json(
      { error: 'Internal subscription handler error. Please try again.' },
      { status: 500 }
    );
  }
}
