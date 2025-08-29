// import React, { useEffect, useState } from "react";
// import { db } from "../../firebase"; // apna firebase config ka path daalna
// import { ref, onValue } from "firebase/database";

// export default function ProductListView() {
//   const [products, setProducts] = useState([]);

//   useEffect(function () {
//     const productsRef = ref(db, "products");
//     onValue(productsRef, function (snapshot) {
//       if (snapshot.exists()) {
//         const data = snapshot.val();
//         const productArray = Object.keys(data).map(function (key, index) {
//           return {
//             id: key,
//             serial: index + 1,
//             name: data[key].name,
//             price: data[key].price,
//           };
//         });
//         setProducts(productArray);
//       } else {
//         setProducts([]);
//       }
//     });
//   }, []);

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">📦 Products List</h2>

//       <div className="overflow-x-auto shadow-lg rounded-lg">
//         <table className="min-w-full border border-gray-300 bg-white">
//           <thead>
//             <tr className="bg-gray-100 text-left">
//               <th className="border px-4 py-2">#</th>
//               <th className="border px-4 py-2">Name</th>
//               <th className="border px-4 py-2">Price</th>
//             </tr>
//           </thead>
//           <tbody>
//             {products.length > 0 ? (
//               products.map(function (product) {
//                 return (
//                   <tr key={product.id} className="hover:bg-gray-50">
//                     <td className="border px-4 py-2">{product.serial}</td>
//                     <td className="border px-4 py-2">{product.name}</td>
//                     <td className="border px-4 py-2">Rs. {product.price}</td>
//                   </tr>
//                 );
//               })
//             ) : (
//               <tr>
//                 <td colSpan="3" className="text-center py-4 text-gray-500">
//                   No products available
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { ref, onValue } from "firebase/database";
import { useNavigate } from "react-router-dom";

export default function ProductListView() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(function () {
    const productsRef = ref(db, "products");
    onValue(productsRef, function (snapshot) {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const productArray = Object.keys(data).map(function (key, index) {
          return {
            id: key,
            serial: index + 1,
            name: data[key].name,
            price: data[key].price,
          };
        });
        setProducts(productArray);
      } else {
        setProducts([]);
      }
    });
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">📦 Products List</h2>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full border border-gray-300 bg-white">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border px-4 py-2">#</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Price</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map(function (product) {
                return (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => navigate(`/products/${product.id}`)} // 👈 navigate detail page
                  >
                    <td className="border px-4 py-2">{product.serial}</td>
                    <td className="border px-4 py-2">{product.name}</td>
                    <td className="border px-4 py-2">Rs. {product.price}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="3" className="text-center py-4 text-gray-500">
                  No products available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
