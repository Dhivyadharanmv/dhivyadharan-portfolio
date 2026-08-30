import type { IconType } from 'react-icons';
import {
  SiPython,
  SiC,
  SiCplusplus,
  SiJavascript,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiReact,
  SiDjango,
  SiStreamlit,
  SiBlender,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { TbDatabase, TbChartHistogram } from 'react-icons/tb';

/** Maps each toolbox entry to its real technology logo. */
export const TOOL_ICONS: Record<string, IconType> = {
  Python: SiPython,
  Java: FaJava,
  C: SiC,
  'C++': SiCplusplus,
  JavaScript: SiJavascript,
  SQL: TbDatabase,
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  'Scikit-learn': SiScikitlearn,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  React: SiReact,
  Django: SiDjango,
  Streamlit: SiStreamlit,
  'Power BI': TbChartHistogram,
  Blender: SiBlender,
};
