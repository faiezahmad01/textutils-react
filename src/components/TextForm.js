import React,{useState} from 'react'

export default function TextForm(props) {
  const handleUpClick = () => {
    // console.log("Upper Case was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Text has been converted to UpperCase!", "Success");
  }
  const handleLoClick = () => {
    // console.log("Upper Case was clicked" + text);
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Text has been converted to LowerCase!", "Success");
  }
  const handleCapitalizeClick = () => {
    let newText = text
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
    setText(newText);
    props.showAlert("Text has been converted to CapitalizedCase!", "Success");
  }
  const handleCopy = () => {
    // console.log("Upper Case was clicked" + text);
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Copied!", "Success");
  }
  const handleExtraSpaces = () => {
    // let newText = text.replace(/\s+/g," ");
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("Extraspace removed!", "Success");
  }
  const handleClearClick = () => {
    // console.log("Upper Case was clicked" + text);
    let newText = "";
    setText(newText);
    props.showAlert("Text Cleared!", "Success");
  }
  
  const handleOnChange = (event) => {
    // console.log("On Change");
    setText(event.target.value);
  }
  const handleKeyDown = (event) => {
    if(event.key === 'Enter'){
      event.preventDefault();
      handleUpClick();
      setText(text => text + " ");
    }
  }
  const [text,setText] = useState('');
  // text = "vhsvd";// Wrong way to change the state
  // setText("new text");// correct way to change the state
  return (
    <>
      <div className='container' style={{backgroundColor: props.mode==='light'?'white':'#11293b', color: props.mode==='light'?'black':'white'}}>
      <h1>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" value={text} placeholder='Enter text here' onChange={handleOnChange} style={{backgroundColor: props.mode==='light'?'white':'grey', color: props.mode==='light'?'black':'white'}} onKeyDown={handleKeyDown} id="myBox" rows="8"></textarea>
        </div>
        <button className='btn btn-secondary' onClick={handleUpClick}>Convert to UpperCase</button>
        <button className='btn btn-secondary mx-2' onClick={handleLoClick}>Convert to LowerCase</button>
        <button className='btn btn-secondary mx-2' onClick={handleCapitalizeClick}>Capitalized Case</button>
        <button className='btn btn-secondary mx-2' onClick={handleCopy}>Copy Text</button>
        <button className='btn btn-secondary mx-2' onClick={handleExtraSpaces}>Remove Extra Spaces</button>
        <button className='btn btn-secondary mx-2' onClick={handleClearClick}>Clear Text</button>
        
      </div>
      <div className="container my-3" style={{backgroundColor: props.mode==='light'?'white':'#11293b', color: props.mode ==='light'?'black':'white'}}>
        <h1>Your Text Summary</h1>
        <p>{text.length != 0 ?text.split(" ").length:0} words and {text.length} characters</p>
        <p>{text.length != 0 ?0.008*text.split(" ").length:0} Minutes to read this text </p>
        <h2>Preview</h2>
        <p>{text.length > 0? text:"Enter something in the above textbox to preview it here."}</p>
      </div>
    </>
    
  )
}
