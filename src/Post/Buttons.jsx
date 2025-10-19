import React,{useState} from 'react';
import './Button.css';
function Buttons({selection, setSelection})
    {
return(
    <div className='class11'>
        <p>Select Post Type</p>
        <div className='class12'>
    <input type='radio' name='post-type' value='article' checked={selection === "Article"}   
            onChange={() => setSelection("Article")}/>
                    <span className='post-type'>Article</span>
                        <input type='radio' name='post-type' value='question' checked={selection === "Question"}   
            onChange={() => setSelection("Question")}/>
                    <span className='post-type'>Question</span>
</div>
</div>
);

    }
export default Buttons;
