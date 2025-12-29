'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import TryImage from '../_compoents/TryImage';
import ProductApi from '../../_utils/ProductApi';
import CameraCapture from '../_compoents/CameraCapture';

export default function TryOnPage() {
  const { productId } = useParams();
  const [userImage, setUserImage] = useState(null);
  const [product, setProduct] = useState(null);

  // جلب بيانات المنتج حسب ID
  useEffect(() => {
    if (productId) {
      ProductApi.getProductById(productId)
        .then(res => setProduct(res.data.data))
        .catch(err => console.error('❌ Error loading product:', err));
    }
  }, [productId]);

  // عند رفع صورة
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const imageURL = URL.createObjectURL(file);
      setUserImage(imageURL);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">👕 Try the T-Shirt On</h1>

      {/* زرين لرفع صورة أو التقاطها */}
      <div className="mb-6 flex flex-col sm:flex-row justify-center gap-4">
        {/* رفع صورة من الجهاز */}
        <label className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-700 transition text-center">
          Upload from Device
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* واجهة التقاط الصورة بالكاميرا */}
      <div className="mb-6">
        <CameraCapture onCapture={(imageUrl) => setUserImage(imageUrl)} />
      </div>

      {/* عرض التيشيرت على صورة المستخدم */}
      {userImage && product && (
        <div className="relative w-full h-[800px] border rounded shadow-md">
          <TryImage userImage={userImage} product={product} />
        </div>
      )}

      {!userImage && (
        <p className="text-center text-gray-500">
          Upload or capture your photo to preview the product on you.
        </p>
      )}
    </div>
  );
}
