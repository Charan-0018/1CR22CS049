import React, { useState } from "react";

function App() {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState(1);
  const [shortenedUrl, setShortenedUrl] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.startsWith("http")) {
      alert("enter a URL");
      return;
    }
    setLoading(true);
    setShortenedUrl("");
    setInfo("");
      const response = await fetch(
        `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`
      );
      if (response.ok) {
        const result = await response.text();
        setShortenedUrl(result);
        const expiryDate = new Date(Date.now() + validity * 24 * 60 * 60 * 1000);
        setInfo(`Valid until: ${expiryDate.toLocaleString()}`);
      } else {
        alert("error shortening URL");
    } 
  };

  return (
    <div style={{ textAlign: "center",marginTop:180 , backgroundColor:"lightblue"}}>
      <h1 style={{color:"red"}}>URL Shortener</h1>
      <h4>Enter your long format URL Here</h4>
      <form onSubmit={handleSubmit}>
        <input style={{width:300,height:30}}
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <br />
        <label style={{paddingTop:20}}>
          Validity period-days:{" "}
          <input
            type="number"
            value={validity}
            onChange={(e) => setValidity(Number(e.target.value))}
            required
          />
        </label>
        <br />
        <button type="submit" style={{backgroundColor:"purple"}} >
          Shorten
        </button>
      </form>
      {shortenedUrl && (
        <div >
          <p>Shortened URL:</p>
          <a href={shortenedUrl} target="_blank" rel="noopener noreferrer">
            {shortenedUrl}
          </a>
          <p>{info}</p>
        </div>
      )}
    </div>
  );
}
export default App;