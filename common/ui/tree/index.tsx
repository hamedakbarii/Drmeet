"use client";

import React, { FC, ReactNode, useEffect, useMemo, useState } from "react";
import Box, { BoxProps } from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Paper, { PaperProps } from "@mui/material/Paper";
import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { TreeItem } from "@mui/x-tree-view/TreeItem";
import { ChevronDown, Folder, File } from "lucide-react";

export interface TreeNode {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  selectable?: boolean;
  defaultExpanded?: boolean;
  children?: TreeNode[];
  // internal flags
  _loaded?: boolean; // whether async children were loaded
}

interface MuiTreeProps {
  data: TreeNode[];
  multiSelect?: boolean;
  showCheckbox?: boolean;
  searchable?: boolean;
  asyncLoadChildren?: (id: string) => Promise<TreeNode[]>;
  defaultExpanded?: string[];
  onNodeClick?: (node: TreeNode) => void;
  onNodeDoubleClick?: (node: TreeNode) => void;
  renderLabel?: (node: TreeNode) => ReactNode;
  boxProps?: BoxProps;
  treeContainerProps?: PaperProps;
  loading?: boolean;
  footer?: ReactNode;
  // UI behavior toggles
  labelClickExpand?: boolean; // clicking the label expands/collapses
  expandOnSearch?: boolean;
}

export const MuiTreeView: FC<MuiTreeProps> = ({
  data,
  multiSelect = false,
  showCheckbox = false,
  searchable = false,
  asyncLoadChildren,
  defaultExpanded = [],
  onNodeClick,
  onNodeDoubleClick,
  renderLabel,
  boxProps,
  treeContainerProps,
  loading = false,
  footer,
  labelClickExpand = true,
  expandOnSearch = true,
}) => {
  // local tree state (keeps track of loaded children)
  const [treeData, setTreeData] = useState<TreeNode[]>(data);
  const [expanded, setExpanded] = useState<string[]>(defaultExpanded);
  const [checked, setChecked] = useState<string[]>([]);
  const [indeterminate, setIndeterminate] = useState<Record<string, boolean>>(
    {}
  );
  const [searchValue, setSearchValue] = useState("");
  const [loadingNodes, setLoadingNodes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (JSON.stringify(treeData) !== JSON.stringify(data)) {
      setTreeData(data);
    }
  }, [data]);

  useEffect(() => {
    if (JSON.stringify(expanded) !== JSON.stringify(defaultExpanded)) {
      setExpanded(defaultExpanded);
    }
  }, [defaultExpanded]);

  // helpers to traverse tree
  const findNodeById = (nodes: TreeNode[], id: string): TreeNode | null => {
    for (const n of nodes) {
      if (n.id === id) return n;
      if (n.children) {
        const r = findNodeById(n.children, id);
        if (r) return r;
      }
    }
    return null;
  };

  const getDescendantIds = (node: TreeNode): string[] => {
    let ids: string[] = [];
    if (!node.children) return ids;
    for (const c of node.children) {
      ids.push(c.id);
      ids = ids.concat(getDescendantIds(c));
    }
    return ids;
  };

  const getAncestors = (
    nodes: TreeNode[],
    id: string,
    path: string[] = []
  ): string[] | null => {
    for (const n of nodes) {
      if (n.id === id) return path;
      if (n.children) {
        const r = getAncestors(n.children, id, [...path, n.id]);
        if (r) return r;
      }
    }
    return null;
  };

  // hierarchical checkbox handling (tri-state with indeterminate)
  const setCheckState = (targetId: string, checkedValue: boolean) => {
    const newChecked = new Set(checked);

    // update descendants
    const node = findNodeById(treeData, targetId);
    if (!node) return;
    const descendants = getDescendantIds(node);

    if (checkedValue) {
      newChecked.add(targetId);
      descendants.forEach((id) => newChecked.add(id));
    } else {
      newChecked.delete(targetId);
      descendants.forEach((id) => newChecked.delete(id));
    }

    // update ancestors indeterminate state
    const newIndeterminate: Record<string, boolean> = {};

    const recomputeAncestors = (nodes: TreeNode[], childId: string) => {
      const ancestors = getAncestors(nodes, childId);
      if (!ancestors) return;
      for (let i = ancestors.length - 1; i >= 0; i--) {
        const ancestorId = ancestors[i];
        const ancNode = findNodeById(treeData, ancestorId);
        if (!ancNode) continue;
        const desc = [ancNode.id].concat(getDescendantIds(ancNode));
        const total = desc.length;
        const checkedCount = desc.filter((id) => newChecked.has(id)).length;
        if (checkedCount === 0) {
          // nothing
          newIndeterminate[ancestorId] = false;
          newChecked.delete(ancestorId);
        } else if (checkedCount === total) {
          newIndeterminate[ancestorId] = false;
          newChecked.add(ancestorId);
        } else {
          newIndeterminate[ancestorId] = true;
          newChecked.delete(ancestorId);
        }
      }
    };

    recomputeAncestors(treeData, targetId);

    setChecked(Array.from(newChecked));
    setIndeterminate((prev) => ({ ...prev, ...newIndeterminate }));
  };

  // expand helpers
  const handleToggleExpand = async (id: string) => {
    const node = findNodeById(treeData, id);
    if (!node) return;

    if (node.children?.length || node._loaded) {
      setExpanded((p) =>
        p.includes(id) ? p.filter((x) => x !== id) : [...p, id]
      );
      return;
    }

    if (asyncLoadChildren) {
      setLoadingNodes((s) => ({ ...s, [id]: true }));
      const children = await asyncLoadChildren(id);
      setTreeData((prev) =>
        prev.map((n) => (n.id === id ? { ...n, children, _loaded: true } : n))
      );
      setExpanded((p) => [...p, id]); // expand after loading
      setLoadingNodes((s) => ({ ...s, [id]: false }));
    }
  };

  // search: filter tree and optionally expand matched branches
  const filterTree = (nodes: TreeNode[]): TreeNode[] => {
    if (!searchValue) return nodes;
    const q = searchValue.trim().toLowerCase();

    const recurse = (arr: TreeNode[]): TreeNode[] => {
      const out: TreeNode[] = [];
      for (const n of arr) {
        const labelStr =
          typeof n.label === "string" ? n.label : String(n.label ?? "");
        const matched = labelStr.toLowerCase().includes(q);
        let children: TreeNode[] | undefined;
        if (n.children) children = recurse(n.children);
        if (matched || (children && children.length)) {
          out.push({ ...n, children });
        }
      }
      return out;
    };

    const filtered = recurse(nodes);

    if (expandOnSearch && filtered.length) {
      // expand all ancestor paths of matched nodes
      const idsToExpand = new Set<string>();

      const collect = (arr: TreeNode[], parentPath: string[] = []) => {
        for (const n of arr) {
          const labelStr =
            typeof n.label === "string" ? n.label : String(n.label ?? "");
          const matched = labelStr.toLowerCase().includes(q);
          if (matched) parentPath.forEach((p) => idsToExpand.add(p));
          if (n.children && n.children.length)
            collect(n.children, [...parentPath, n.id]);
        }
      };

      collect(filtered, []);
      setExpanded((prev) =>
        Array.from(new Set([...prev, ...Array.from(idsToExpand)]))
      );
    }

    return filtered;
  };

  const filteredData = useMemo(
    () => filterTree(treeData),
    [treeData, searchValue]
  );

  const handleLabelClick = (node: TreeNode) => {
    onNodeClick?.(node);
    if (labelClickExpand) handleToggleExpand(node.id);
  };

  const renderLabelNode = (node: TreeNode) => (
    <div
      className="flex items-center gap-2"
      onClick={(e) => e.stopPropagation()}
    >
      {showCheckbox && (
        <Checkbox
          size="small"
          disabled={node.disabled}
          checked={checked.includes(node.id)}
          indeterminate={!!indeterminate[node.id]}
          onChange={(e) => setCheckState(node.id, e.target.checked)}
          onClick={(e) => e.stopPropagation()}
        />
      )}
      <span className="flex items-center gap-1">
        {node.icon ?? <File size={14} />}
      </span>
      <span>{renderLabel ? renderLabel(node) : node.label}</span>
      {loadingNodes[node.id] && <CircularProgress size={12} />}
    </div>
  );

  const renderNodes = (nodes: TreeNode[]) =>
    nodes.map((node) => (
      <TreeItem
        key={node.id}
        itemId={node.id}
        label={
          <div
            className="w-full flex items-center justify-between"
            onClick={(e) => {
              // label click should expand and trigger onNodeClick
              e.stopPropagation();
              if (labelClickExpand) handleToggleExpand(node.id);
            }}
          >
            <div
              onClick={() => handleLabelClick(node)}
              onDoubleClick={() => onNodeDoubleClick?.(node)}
            >
              {renderLabelNode(node)}
            </div>
            <div>
              {/* chevron icon for affordance */}
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleExpand(node.id);
                }}
              >
                <ChevronDown size={14} />
              </IconButton>
            </div>
          </div>
        }
      >
        {node.children && node.children.length
          ? renderNodes(node.children)
          : null}
      </TreeItem>
    ));

  return (
    <Box {...boxProps}>
      <Paper {...treeContainerProps} className="p-2">
        {searchable && (
          <Box className="mb-2">
            <TextField
              fullWidth
              size="small"
              placeholder="جستجو..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </Box>
        )}

        {loading ? (
          <Box className="p-6">
            <Typography>در حال بارگذاری...</Typography>
            <Box className="mt-2">
              <CircularProgress />
            </Box>
          </Box>
        ) : (
          <SimpleTreeView
            multiSelect={multiSelect}
            expandedItems={expanded}
            className="max-h-[420px] overflow-auto"
          >
            {filteredData && filteredData.length ? (
              renderNodes(filteredData)
            ) : (
              <Typography align="center">موردی جهت نمایش وجود ندارد</Typography>
            )}
          </SimpleTreeView>
        )}

        {footer && <Box className="mt-2 border-t pt-2">{footer}</Box>}
      </Paper>
    </Box>
  );
};

export default MuiTreeView;
