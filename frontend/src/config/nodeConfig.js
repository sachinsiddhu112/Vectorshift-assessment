// config/nodeConfig.js — central registry of all node types with metadata

import { FiDownload, FiUpload } from 'react-icons/fi';
import { TbBrain } from 'react-icons/tb';
import { MdTextFields, MdTransform, MdApi } from 'react-icons/md';
import { VscFilter } from 'react-icons/vsc';
import { BiMerge } from 'react-icons/bi';
import { AiOutlineDatabase } from 'react-icons/ai';

export const NODE_TYPES_CONFIG = [
  { type: 'customInput',  label: 'Input',     icon: FiDownload        },
  { type: 'llm',          label: 'LLM',       icon: TbBrain           },
  { type: 'customOutput', label: 'Output',    icon: FiUpload          },
  { type: 'text',         label: 'Text',      icon: MdTextFields      },
  { type: 'filter',       label: 'Filter',    icon: VscFilter         },
  { type: 'transform',    label: 'Transform', icon: MdTransform       },
  { type: 'merge',        label: 'Merge',     icon: BiMerge           },
  { type: 'api',          label: 'API',       icon: MdApi             },
  { type: 'database',     label: 'Database',  icon: AiOutlineDatabase },
];
