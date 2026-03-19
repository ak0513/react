import React, { useRef, forwardRef } from "react";

const Input = forwardRef(({ value, onChange, placeholder }, ref) => {
    return <input ref={ref} value={value} onChange={onChange} placeholder={placeholder} />;
});

export default Input;