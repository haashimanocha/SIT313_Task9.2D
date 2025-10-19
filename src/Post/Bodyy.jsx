
import './question.css';

function Bodyy(props){
    return(
        <div>
            <p>{props.problem}</p>
            <textarea 
                rows={6}
                value={props.descriptionValue || ''}
                onChange={(e) => props.onDescriptionChange(e.target.value)}
            >{props.text}</textarea>
            
            <div className='tags'>
                <p>Tags</p>
                <input 
                    type="text" 
                    placeholder="Please add upto 3 tags to describe what your question is about e.g., java"
                    value={props.tagsValue || ''}
                    onChange={(e) => props.onTagsChange(e.target.value)}
                />
            </div>
        </div>
    );
}

export default Bodyy;