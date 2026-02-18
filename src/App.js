import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div>
      <div className='flex justify-between px-4'>
        <PipelineToolbar />
        <SubmitButton />
      </div>
      
      <PipelineUI />
      <ToastContainer />
    </div>
  );
}

export default App;
