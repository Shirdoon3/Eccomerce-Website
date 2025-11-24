import React from 'react'
import Modal from 'react-modal';
import { useDispatch, useSelector } from 'react-redux';
import { handleModal } from '../../featurs/modelSlice.js';

Modal.setAppElement('#root');

const ProductModal = () => {

  const dispatch = useDispatch();
  
  const isOpen = useSelector((state) => state.model.isOpen);
  const selected = useSelector((state) => state.products.selectedProduct);

  const closeModal = () => {
    dispatch(handleModal());
  };

  if (!selected) return null; // ka hortag error

  return (
  <div className='max-w-4xl mx-auto'>

  <Modal
    isOpen={isOpen}
    onRequestClose={closeModal}
    style={{
      content: {
       top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    borderRadius: '8px',
      }
    }}
  >

    <div className='flex space-x-6'>
      
      {/* LEFT: Image */}
      <div>
        <img
          className='w-44 h-44 rounded object-cover shadow'
          src={selected?.image}
          alt={selected?.name}
        />
      </div>

      {/* RIGHT: Details */}
      <div className='flex space-x-10'>

        {/* Column 1 */}
        <div className='flex flex-col space-y-2 text-[15px]'>

          <div className='flex space-x-1'>
            <span className='font-bold'>Name:</span>
            <p className='text-gray-700'>{selected?.name}</p>
          </div>

          <div className='flex space-x-1'>
            <span className='font-bold '>Country:</span>
            <p className='text-gray-700'>{selected?.country}</p>
          </div>

          <div className='flex space-x-1'>
            <span className='font-bold '>Manufacture:</span>
            <p className='text-gray-700'>{selected?.manufacture_date}</p>
          </div>

          <div className='flex space-x-1'>
            <span className='font-bold '>Expiry:</span>
            <p className='text-gray-700'>{selected?.expiry_date}</p>
          </div>

        </div>

        {/* Column 2 */}
        <div className='flex flex-col space-y-2 text-[15px]'>

          <div className='flex space-x-1'>
            <span className='font-bold'>Barcode:</span>
            <p className='text-gray-700'>{selected?.barcode}</p>
          </div>

          <div className='flex space-x-1'>
            <span className='font-bold'>Rate:</span>
           <p className="text-xl flex">
  {Array(5)
    .fill(0)
    .map((_, index) => (
      <span
        key={index}
        className={index < Math.floor(selected?.rate) ? "text-yellow-500" : "text-gray-400"}
      >
        ★
      </span>
    ))}
</p>
          </div>

          <div className='flex space-x-1'>
            <span className='font-bold'>Stock:</span>
            <p className='text-gray-700'>{selected?.stock}</p>
          </div>

          <div className='flex space-x-1'>
            <span className='font-bold'>Price:</span>
            <p className='text-green-600 font-semibold'>${selected?.price}</p>
          </div>

        </div>

      </div>
    </div>

  </Modal>

</div>

  );
}

export default ProductModal;
