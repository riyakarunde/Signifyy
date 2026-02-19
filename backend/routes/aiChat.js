router.post("/ai-chat", async (req, res) => {
  const { message, lang } = req.body;

  let systemPrompt = "You are a helpful assistant.";

  if (lang === "hi")
    systemPrompt = "Reply only in Hindi language.";
  else if (lang === "mr")
    systemPrompt = "Reply only in Marathi language.";

  const completion = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: message },
    ],
  });

  res.json({
    reply: completion.choices[0].message.content,
  });
});
