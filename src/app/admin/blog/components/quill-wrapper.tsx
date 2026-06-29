"use client";

import React, { forwardRef } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

type QuillProps = React.ComponentProps<typeof ReactQuill>;

// forwardRef wrapper so the parent (loaded via next/dynamic) can still
// reach the underlying ReactQuill instance / DOM node.
const QuillWrapper = forwardRef<ReactQuill, QuillProps>(function QuillWrapper(
  props,
  ref,
) {
  return <ReactQuill ref={ref} {...props} />;
});

export default QuillWrapper;
