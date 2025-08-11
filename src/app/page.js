"use client"

import React, { useEffect, useState } from "react";

const QuoteGenerator = () => {
  const [quote, setQuote] = useState(null);

  const fetchQuote = async () => {
    try {
      const response = await fetch("https://dummyjson.com/quotes/random");
      const data = await response.json();
      setQuote(data);
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

return (
    <div className="con">
      {<h2>Random Quotes</h2>}

      {quote ? (
        <div className="box">
          <p>"{quote.quote}"</p>
          <p>-{quote.author}</p>
        </div>
      ) : (
        <p>Yükleniyor...</p>
      )}

      <button onClick={fetchQuote}>
        Yeni Alıntı
      </button>
    </div>
  );
};

export default QuoteGenerator;
