import { PipelineToolbar } from './components/layout/PipelineToolbar';
import { PipelineUI } from './components/layout/PipelineUI';
import { SubmitButton } from './components/layout/SubmitButton';
import { TipsBanner } from './components/TipsBanner';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', position: 'relative' }}>
      <div className='flex justify-between px-4'>
        <PipelineToolbar />
        <SubmitButton />
      </div>
      <PipelineUI />
      <ToastContainer />
      <TipsBanner />
    </div>
  );
}

export default App;
