import React, { useState } from "react";
import CheckboxTree from "react-checkbox-tree";
import "react-checkbox-tree/lib/react-checkbox-tree.css";

// Tree data
const nodes = [
  {
    value: "ParentOne",
    label: "ParentOne",
    children: [
      {
        value: "SectionOneChild",
        label: "SectionOneChild",
        children: [
          {
            value: "SectionOneChil-of-Child-1",
            label: "SectionOneChil-of-Child-1",
            children: [
              {
                value: "SectionOneChil-of-Child-1-of-Child",
                label: "SectionOneChil-of-Child-1-of-Child"
              }
            ]
          },
          {
            value: "SectionOneChil-of-Child-2",
            label: "SectionOneChil-of-Child-2"
          }
        ]
      },
      {
        value: "SectionTwo",
        label: "SectionTwo",
        children: [
          {
            value: "SectionTwo-Child",
            label: "SectionTwo-Child"
          }
        ]
      }
    ]
  },
  {
    value: "ParentTwo",
    label: "ParentTwo",
    children: [
      {
        value: "ParentTwo-Child-1",
        label: "ParentTwo-Child-1"
      },
      {
        value: "ParentTwo-Child-2",
        label: "ParentTwo-Child-2"
      }
    ]
  }
];

// Functional component for Tree
const Tree = () => {
  // State hooks to track checked and expanded nodes
  const [checked, setChecked] = useState([]);
  const [expanded, setExpanded] = useState([]);

  return (
    <CheckboxTree
      nodes={nodes}
      checked={checked}
      expanded={expanded}
      onCheck={setChecked} // updates checked state
      onExpand={setExpanded} // updates expanded state
    />
  );
};

export default Tree;
