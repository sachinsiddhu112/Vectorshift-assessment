// config/nodeConfig.js — central registry of all node types with metadata

import { FiDownload, FiUpload } from 'react-icons/fi';
import { TbBrain } from 'react-icons/tb';
import { MdTextFields, MdTransform, MdApi } from 'react-icons/md';
import { VscFilter } from 'react-icons/vsc';
import { BiMerge } from 'react-icons/bi';
import { AiOutlineDatabase } from 'react-icons/ai';

export const NODE_TYPES_CONFIG = [
  { type: 'customInput',  label: 'Input',     icon: FiDownload,        mainOutput: 'value' },
  { type: 'llm',          label: 'LLM',       icon: TbBrain,           mainInput: 'prompt', mainOutput: 'response' },
  { type: 'customOutput', label: 'Output',    icon: FiUpload,          mainInput: 'value' },
  { type: 'text',         label: 'Text',      icon: MdTextFields,      mainOutput: 'output' },
  { type: 'filter',       label: 'Filter',    icon: VscFilter,         mainInput: 'input',  mainOutput: 'filtered' },
  { type: 'transform',    label: 'Transform', icon: MdTransform,       mainInput: 'input',  mainOutput: 'transformed' },
  { type: 'merge',        label: 'Merge',     icon: BiMerge,           mainInput: 'input1', mainOutput: 'merged' },
  { type: 'api',          label: 'API',       icon: MdApi,             mainInput: 'trigger', mainOutput: 'response' },
  { type: 'database',     label: 'Database',  icon: AiOutlineDatabase, mainInput: 'query-params', mainOutput: 'results' },
];
