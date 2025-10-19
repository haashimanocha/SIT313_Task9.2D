import "./Titlebox.css";

function Titlebox(props) {
  return (
    <div className="tit-container">
      <p className="tit-label"><strong>{props.label}</strong></p>
      <input 
        className="tit-input"   
        type="text" 
        placeholder={props.placeholder}
        value={props.value || ''}
        onChange={(e) => props.onChange(e.target.value)} 
      />
    </div>
  );
}

export default Titlebox;
