import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    // Parse JSON body sent from frontend form
    const body = await req.json();
    console.log("📩 New Message:", body);

    // Example: you can store this data in a database or send an email
    // For now, we’ll just return it back as success message

    return NextResponse.json(
      {
        success: true,
        message: "Form submitted successfully!",
        data: body,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error handling contact form:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while submitting the form.",
      },
      { status: 500 }
    );
  }
}
