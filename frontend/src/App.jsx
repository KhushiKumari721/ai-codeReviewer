/*
npm i prismjs
npm i react-simple-code-editor
npm install axios cors react-markdown rehype-highlight highlight.js
*/



import { useState } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import ReactMarkdown from "react-markdown"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"
import axios from 'axios'
import './App.css'

const CodeEditor = Editor.default || Editor;

function App() {

    const [code, setCode] = useState(`function sum(a, b) {
    return a + b;
}`)

    const [review, setReview] = useState('')

    async function reviewCode() {
        try {
            const response = await axios.post(
                'http://localhost:3000/ai/get-review',
                { code }
            )

            const reviewData = response.data

            setReview(
                typeof reviewData === 'string'
                    ? reviewData
                    : reviewData.review || ''
            )

        } catch (error) {
            console.error("Error while reviewing code:", error)
            setReview("Unable to review code. Please try again.")
        }
    }

    return (
        <>
            <main>
                <div className="left">

                    <div className="code">
                        <CodeEditor
                            value={code}
                            onValueChange={code => setCode(code)}
                            highlight={code =>
                                prism.highlight(
                                    code,
                                    prism.languages.javascript,
                                    "javascript"
                                )
                            }
                            padding={10}
                            style={{
                                fontFamily: '"Fira code", "Fira Mono", monospace',
                                fontSize: 16,
                                border: "1px solid #ddd",
                                borderRadius: "5px",
                                height: "100%",
                                width: "100%"
                            }}
                        />
                    </div>

                    <div
                        onClick={reviewCode}
                        className="review"
                    >
                        Review
                    </div>

                </div>

                <div className="right">
                    <ReactMarkdown
                        rehypePlugins={[rehypeHighlight]}
                    >
                        {review}
                    </ReactMarkdown>
                </div>

            </main>
        </>
    )
}

export default App