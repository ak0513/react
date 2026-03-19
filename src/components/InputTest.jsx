import { useState, useRef, forwardRef } from "react";
import Button from './Button'
import ButtonGroup from './ButtonGroup'

// Input 컴포넌트
const Input = ({
    type = 'text',
    placeholder = '입력하세요',
    disabled = false,
    autoComplete = 'off',
    ...props
}) => {
    const inputRef = useRef(null);

    const focusInput = () => {
        inputRef.current.focus();
        inputRef.current.value = '';
    };

    return (
        <div>
            <input
                ref={inputRef}
                type={type}
                placeholder={placeholder}
                disabled={disabled}
                autoComplete={autoComplete}
                {...props}
            />
            <Buttons onClick={focusInput} label="삭제" />
            <button type="button">다음</button>
        </div>
    );
}

// Button 컴포넌트
const Buttons = ({ onClick, label }) => {
    return (
        <button type="button" onClick={onClick}>
            {label}
        </button>
    )
}



const InputTest = () => {

    return (
        <div>
            InputTest
            <div>
                <Input type="password" placeholder="비밀번호" />
            </div>
            <div>
                <Input type="tel" placeholder="전화번호" />
            </div>

            Button
            <Button>확인</Button>

            <Button variant="secondary"><span className="sub">12112</span>취소</Button>

            <Button variant="danger" size="sm">
                삭제
            </Button>

            <Button loading>저장</Button>
            <Button type="submit">제출</Button>
            <ButtonGroup gap={16}>
                <div style={{ flex: 3 }}>
                    <Button variant="secondary">취소</Button>
                </div>
                <Button>확인</Button>
            </ButtonGroup>

        </div>
    )
}

export default InputTest