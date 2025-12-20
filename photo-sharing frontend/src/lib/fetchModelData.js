async function fetchModel(url, options = {}) {
  const response = await fetch("http://localhost:8081" + url, {
    credentials: "include", 
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error("API error");
  }

  return response.json();
}

export default fetchModel;
