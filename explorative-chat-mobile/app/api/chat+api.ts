import { OpenRouter } from "@openrouter/sdk";

const DEFAULT_MODEL = "anthropic/claude-sonnet-4.5";

const openRouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req: Request) {
  const { model, messages } = await req.json();

  if (!messages) {
    return new Response("No messages provided", { status: 400 });
  }

  try {
    // Setup streaming response
    const encoder = new TextEncoder();
    const stream = new TransformStream();
    const writer = stream.writable.getWriter();

    // Chat stream using the OpenRouter SDK
    const response = await openRouter.chat.send({
      model: model || DEFAULT_MODEL,
      messages: messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
      stream: true,
      streamOptions: { includeUsage: true },
    });

    for await (const chunk of response) {
      console.log("chunk", chunk);
      // Log chunk details for debugging
      const content = chunk.choices?.[0]?.delta?.content;
      if (content) {
        console.log("Content:", content);
      }

      // Final chunk includes usage stats
      if (chunk.usage) {
        console.log("Usage:", chunk.usage);
      }

      // Stream chunk to client
      await writer.write(encoder.encode(JSON.stringify(chunk)));
    }
    await writer.close();

    // Return the readable stream
    return new Response(stream.readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error(error);
    return new Response("Error", { status: 500 });
  }
}
