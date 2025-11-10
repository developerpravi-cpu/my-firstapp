import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    // Parse incoming form data
    const body = await req.json();

    // Define where to store messages
    const filePath = path.join(process.cwd(), "messages.json");

    // Read existing messages (if any)
    let existingData = [];
    if (fs.existsSync(filePath)) {
      const fileData = fs.readFileSync(filePath, "utf-8");
      existingData = JSON.parse(fileData || "[]");
    }

    // Add the new message
    const newMessage = {
      id: Date.now(),
      ...body,
      date: new Date().toISOString(),
    };
    existingData.push(newMessage);

    // Save updated data back to file
    fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));

    console.log("✅ Message saved successfully:", newMessage);

    return NextResponse.json(
      {
        success: true,
        message: "Form submitted and saved successfully!",
        data: newMessage,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error saving message:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while saving the form data.",
      },
      { status: 500 }
    );
  }
}
