import React, { useState, useRef, useMemo, useEffect } from "react";
import JoditEditor from "jodit-react";

const Editor = ({ content, setContent }) => {
  const editor = useRef(null);

  useEffect(() => {
    console.log(content);
  }, [content]);

  const config = useMemo(
    () => ({
      readonly: false, // all options from https://xdsoft.net/jodit/docs/,
      height: 500,
      allowResizeY: false,
      placeholder: "Start typings...",
    }),
    []
  );
  return( 
    <div className="mt-5">
      <JoditEditor
        ref={editor}
        value={content}
        config={config}
        tabIndex={1} // tabIndex of textarea
        onBlur={(newContent) => setContent(newContent)} // preferred to use only this option to update the content for performance reasons
        onChange={(newContent) => setContent(newContent)}
      />
    </div>
  );
};

export default Editor;
