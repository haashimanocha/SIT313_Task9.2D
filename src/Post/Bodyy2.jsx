
import './Article.css';
import './Bodyy2.css';

function Bodyy2(props) {
    return (
        <div>
            <p>{props.abstract}</p>
            <textarea 
                rows={2} 
                placeholder={props.text2}
                value={props.abstractValue || ''}
                onChange={(e) => props.onAbstractChange(e.target.value)}
            ></textarea>
            
            <p>{props.problem}</p>
            <textarea 
                rows={4} 
                placeholder={props.text}
                value={props.articleValue || ''}
                onChange={(e) => props.onArticleChange(e.target.value)}
            ></textarea>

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

export default Bodyy2;