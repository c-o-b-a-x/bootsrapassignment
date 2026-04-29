import { useState } from "react";

function App() {
  return <Hero imgSrc="./src/assets/Quotes.jpg" />;
}

function Hero({ imgSrc }) {
  const styles = {
    background: `url(${imgSrc})`,
    backgroundSize: "cover",
  };
  const quotes = [
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
    },
    {
      text: "In the middle of every difficulty lies opportunity.",
      author: "Albert Einstein",
    },
    {
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill",
    },
    {
      text: "Do what you can, with what you have, where you are.",
      author: "Theodore Roosevelt",
    },
    {
      text: "Believe you can and you're halfway there.",
      author: "Theodore Roosevelt",
    },
    {
      text: "Act as if what you do makes a difference. It does.",
      author: "William James",
    },
    {
      text: "Keep your face always toward the sunshine—and shadows will fall behind you.",
      author: "Walt Whitman",
    },
    {
      text: "It always seems impossible until it's done.",
      author: "Nelson Mandela",
    },
    {
      text: "Don’t watch the clock; do what it does. Keep going.",
      author: "Sam Levenson",
    },
    {
      text: "Everything you’ve ever wanted is on the other side of fear.",
      author: "George Addair",
    },
    {
      text: "Hardships often prepare ordinary people for an extraordinary destiny.",
      author: "C.S. Lewis",
    },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
    { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
    { text: "What we think, we become.", author: "Buddha" },
    {
      text: "Start where you are. Use what you have. Do what you can.",
      author: "Arthur Ashe",
    },
  ];

  const getRandomQuote = () =>
    quotes[Math.floor(Math.random() * quotes.length)];

  const [quote, setQuote] = useState(getRandomQuote());

  return (
    <div className="px-4 py-5 my-5 text-center" style={styles}>
      <h1 className="display-5 fw-bold">Quote hero</h1>

      <div className="col-lg-6 mx-auto" style={{ color: "white" }}>
        <p className="lead mb-4">Quotes</p>

        <RandomQuote text={quote.text} author={quote.author} />

        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center mt-3">
          <button
            type="button"
            onClick={() => setQuote(getRandomQuote())}
            className="btn btn-primary btn-lg px-4 gap-3"
          >
            Quote button
          </button>
        </div>
      </div>
    </div>
  );
}

function RandomQuote({ text, author }) {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">{author}</h5>
        <p className="card-text">{text}</p>
      </div>
    </div>
  );
}

export default App;
