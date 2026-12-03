import React, { useRef, useEffect } from 'react';

/**
 * AutoWrapCell
 * Content-aware auto-expanding table cell input.
 * - Edit mode: auto-resizing textarea that wraps text and expands row height vertically.
 * - Preview/Print mode: wrapped div with pre-wrap and overflow-wrap: anywhere.
 */
const AutoWrapCell = ({
  value = '',
  onChange,
  isPreview = false,
  align = 'center',
  fontSize = '0.72rem',
  placeholder = ''
}) => {
  const textareaRef = useRef(null);

  const adjustHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  };

  useEffect(() => {
    if (!isPreview) {
      adjustHeight();
    }
  }, [value, isPreview]);

  if (isPreview) {
    return (
      <div
        style={{
          whiteSpace: 'pre-wrap',
          overflowWrap: 'anywhere',
          wordBreak: 'normal',
          textAlign: align,
          fontSize,
          lineHeight: 1.25,
          width: '100%',
          boxSizing: 'border-box'
        }}
      >
        {value}
      </div>
    );
  }

  return (
    <textarea
      ref={textareaRef}
      rows={1}
      value={value}
      placeholder={placeholder}
      onChange={(e) => {
        onChange(e.target.value);
        adjustHeight();
      }}
      style={{
        width: '100%',
        maxWidth: '100%',
        border: 'none',
        outline: 'none',
        resize: 'none',
        overflow: 'hidden',
        background: 'transparent',
        fontFamily: 'inherit',
        fontSize,
        lineHeight: 1.25,
        textAlign: align,
        whiteSpace: 'pre-wrap',
        overflowWrap: 'anywhere',
        wordBreak: 'normal',
        boxSizing: 'border-box',
        padding: '1px 0',
        display: 'block'
      }}
    />
  );
};

export default AutoWrapCell;

