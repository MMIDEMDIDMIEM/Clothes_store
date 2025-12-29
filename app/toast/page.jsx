import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Toast({ children }) {
  return (
    <>
      {children}
      <ToastContainer />
    </>
  );
}
