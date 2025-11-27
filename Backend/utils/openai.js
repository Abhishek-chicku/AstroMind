// import "dotenv/config";

// const getOpenAIResponse = async (message) => {
//   const options = {
//     method: "post",
//     headers: {
//       "content-type": "application/json",
//       authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//     },
//     body: JSON.stringify({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "user",
//           content: message,
//         },
//       ],
//     }),
//   };

//   try {
//     const response = await fetch(
//       "https://api.openai.com/v1/chat/completions",
//       options
//     );
//     const data = await response.json();
//     // console.log(data.choices[0].message.content);
//     return data.choices[0].message.content;
//   } catch (e) {
//     console.log(e);
//   }
// };

// export default getOpenAIResponse;

import "dotenv/config";

const getOpenAIResponse = async (message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
    }),
  };

  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      options
    );

    const data = await response.json();

    // Improved error handling
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error("OpenAI returned unexpected response:", data);
      return "Sorry, I couldn't generate a reply.";
    }

    return data.choices[0].message.content;
  } catch (e) {
    console.error("Error fetching from OpenAI:", e);
    return "Sorry, an error occurred while generating a reply.";
  }
};

export default getOpenAIResponse;
