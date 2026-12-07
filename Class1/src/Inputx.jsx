// Inputx.jsx
function Inputx({ lable, typex, placeholderx, valuex, onChangex, name }) {
    return (
        <div>
            <label>{lable}</label>
            <input 
                type={typex} 
                name={name} 
                placeholder={placeholderx} 
                onChange={onChangex} 
                value={valuex} 
            />
        </div>
    );
}

export default Inputx;