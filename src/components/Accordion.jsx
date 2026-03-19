import { useState, useRef } from "react";

const Accordion = () => {
    const [openId, setOpenId] = useState(null);
    const bodyRefs = useRef({});

    const toggleAccordion = (e) => {
        const bodyId = e.currentTarget.getAttribute("aria-controls");
        setOpenId((prev) => (prev === bodyId ? null : bodyId));
        console.log('openId', openId)
    };

    const getMaxHeight = (id) => {
        if (openId !== id) return "0px";
        return `${bodyRefs.current[id]?.scrollHeight}px`;
    };

    return (
        <div className="sections">
            <div className="page_header">
                <div className="page_tit">Home</div>
            </div>
            <div className="section">
                <div className="accordion" role="presentation">
                    <div className={`accordion_item ${openId === "accordion_body_0" ? "is_active" : ""}`}>
                        <h3 className="accordion_header">
                            <button
                                id="accordion_button_0"
                                className="accordion_button"
                                aria-expanded={openId === "accordion_body_0"}
                                aria-controls="accordion_body_0"
                                onClick={toggleAccordion}
                            >
                                <span className="accordion_title">아코디언 1</span>
                            </button>
                        </h3>

                        <div
                            id="accordion_body_0"
                            ref={(el) => (bodyRefs.current["accordion_body_0"] = el)}
                            className="accordion_body"
                            style={{ maxHeight: getMaxHeight("accordion_body_0") }}
                        >
                            <div className="accordion_content">
                                첫 번째 아코디언 내용입니다.<br />
                                첫 번째 아코디언 내용입니다.<br />
                                첫 번째 아코디언 내용입니다.<br />
                                첫 번째 아코디언 내용입니다.<br />
                                첫 번째 아코디언 내용입니다.<br />
                                첫 번째 아코디언 내용입니다.<br />
                                첫 번째 아코디언 내용입니다.<br />
                                첫 번째 아코디언 내용입니다.<br />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Accordion;
