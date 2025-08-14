import React,{useState} from 'react'

export default function TextForm(props) {

    const handleupclick = () => {
        // console.log("uppercase button clicked" + text)
        let newText = text.toUpperCase();
        setText(newText)
    }

    const handleupchange = (event) => {
        // console.log("On change");
        setText(event.target.value);
    }

    const handlelowclick   = () => {
        console.log("lowercase button clicked" + text)
        let newText = text.toLowerCase();
        setText(newText)
    }

    const handleclearclick   = () => {
        let newText = '';
        setText(newText)
    }

    const  handlecopyclick  = () => {
        var text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value);
    }

    const  handleremoveclick  = () => {
       let newText = text.split(/[  ]+/);
       setText(newText.join(" "))
    }


    const [text, setText] = useState("");
    // text = "hello k xa "//wrong way to change the state.
    // setText("hello my boy") // correct way to change the state of text.

  return (
    <>
    <div className='container'>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" value={text} onChange={handleupchange} id="myBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-3" onClick={handleupclick}>Convert to Uppercase</button>
        <button className="btn btn-danger mx-3" onClick={handlelowclick}>Convert to Lowercase</button>
        <button className="btn btn-success mx-3" onClick={handleclearclick}>Clear text</button>
        <button className="btn btn-secondary mx-3" onClick={handlecopyclick}>Copy Text</button>
        <button className="btn btn-warning mx-3" onClick={handleremoveclick}>Remove extra space</button>
    </div>
    <div className="container my-3">
        <h1>Your text summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} minutes read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter something in above textbox to preview here."}</p>
    </div>
    </>
  )
}
