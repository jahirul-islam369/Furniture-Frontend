import React, { useContext, useEffect, useState } from "react";
import Rating from "react-rating";
import { IoIosStarOutline, IoMdStar } from "react-icons/io";
import Title from "../Shared/Title";
import ProductCart from "../Shared/ProductCart";
import { Link, useParams } from "react-router";
import useFetch from "../../hook/useFetch";
import { AuthContext } from "../Context/AuthContext";
import axiosPublic from "../../Config/axiosPublic";
import Swal from "sweetalert2";
import { CartContext } from "../Context/CartContext";
import { Minus, Plus, Star, Twitter } from "lucide-react";
import PageName from "../Shared/PageName";
import ScrollToTop from "../scrollTop";
import { WishlistContext } from "../Context/WishlishContext";

const ProductDatail = () => {
  const { id } = useParams();
  // console.log(id);
  const { data: productDetails, refetch } = useFetch(`product/${id}`);
  console.log(productDetails);

  const { refetch: cartRefetch } = useContext(CartContext);
  const { refetch: wishlistRefetch } = useContext(WishlistContext);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedTab, setSelectedTab] = useState("description");
  const [quantity, setQuantity] = useState(1);

  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState("purple");

  useEffect(() => {
    setSelectedImage(productDetails?.imageUrls?.[0]);
  }, [productDetails]);

  useEffect(() => {
    refetch();
  }, [id]);

  // useEffect(() => {
  //   const result = async () => {
  //     try {
  //       const response = await axios.get(`http://localhost:3000/product/${id}`);
  //       console.log(response.data);
  //       setProduct(response.data);
  //       setSelectedImage(response?.data?.imageUrls?.[0]);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   result();
  // }, [id]);

  const { data: productData } = useFetch(`products`);

  //  useEffect(() => {
  //    const result = async () => {
  //      try {
  //        const response = await axios.get("http://localhost:3000/product");
  //        console.log(response.data);
  //        setProductData(response.data?.data || response.data || []);
  //      } catch (error) {
  //        console.log(error);
  //      }
  //    };
  //    result();
  //  }, []);

  const handleChangeQuantity = (delta) => {
    setQuantity(
      delta == "+" ? quantity + 1 : quantity > 1 ? quantity - 1 : quantity - 0,
    );
  };

  const { user } = useContext(AuthContext);

const openLoginModal = () => {
  // স্ক্রিন সাইজ চেক করা (১০২৪ পিক্সেলের নিচে হলে মোবাইল ধরা হয়)
  const isMobile = window.innerWidth < 1024;

  if (isMobile) {
    const modal2 = document.getElementById("auth_modal2");
    if (modal2) modal2.showModal();
  } else {
    const modal = document.getElementById("auth_modal");
    if (modal) modal.showModal();
  }
};


  const handleAddToCart = async () => {
    const { _id, ...rest } = productDetails;
    if (!productDetails?._id) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Product not loaded yet. Please try again.",
      });
      return;
    }
    if (user?.email) {
      try {
        const result = await axiosPublic.post("/cart", {
          productID: _id,
          email: user.email,
          quantity,
        });
        // console.log(result.data);
        if (result.data?.error) {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: result.data.error,
            footer: '<a href="/cartPage">view Cart</a>',
          });
        }
        if (result.data?.insertedId) {
          Swal.fire({
            title: "Success",
            text: "Product Added To cart !",
            icon: "success",
            footer: '<a href="/cartPage">view Cart</a>',
          });
        }
        cartRefetch();
      } catch (error) {
        // console.log(error);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
          footer: '<a href="/cartPage">view Cart</a>',
        });
      }
    } else {
      openLoginModal()
    }
  };

   const handleAddToWishlist = async () => {
     const { _id, ...rest } = productDetails;
     if (!productDetails?._id) {
       Swal.fire({
         icon: "error",
         title: "Oops...",
         text: "Product not loaded yet. Please try again.",
       });
       return;
     }
     if (user?.email) {
       try {
         const result = await axiosPublic.post("/wishlist", {
           productID: _id,
           email: user.email,
         });
         // console.log(result.data);
         if (result.data?.error) {
           Swal.fire({
             icon: "error",
             title: "Oops...",
             text: result.data.error,
             footer: '<a href="/wishlist">view wishlist</a>',
           });
         }
         if (result.data?.insertedId) {
           Swal.fire({
             title: "Success",
             text: "Product Added To Wishlist !",
             icon: "success",
             footer: '<a href="/wishlist">view wishlist</a>',
           });
         }
         // cartRefetch();
         wishlistRefetch();
       } catch (error) {
         // console.log(error);
         Swal.fire({
           icon: "error",
           title: "Oops...",
           text: error.message,
           footer: '<a href="/wishlist">view wishlist</a>',
         });
       }
     } else {
      openLoginModal()
     }
   };

  return (
    <div>
      <ScrollToTop />
      <div className="container mx-auto  space-y-10">
        <div className="max-w-7xl mx-auto px-4 py-8 font-sans text-black">
          {/* Top Section: Product Gallery & Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Left: Image Gallery */}
            <div className="flex flex-col md:flex-row gap-6">
              {/* Thumbnails */}
              <div className="flex flex-row md:flex-col gap-4 order-2 md:order-1">
                {productDetails?.imageUrls?.map((img, i) => (
                  <div
                    key={i}
                    className="w-20 h-20 bg-[#F9F1E7] rounded-lg overflow-hidden cursor-pointer"
                  >
                    <img
                      src={img}
                      onClick={() => setSelectedImage(img)}
                      alt="thumb"
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                  </div>
                ))}
              </div>

              {/* Main Image */}
              <div className="flex-1 bg-[#F9F1E7] rounded-xl overflow-hidden order-1 md:order-2 h-[500px]">
                <img
                  src={selectedImage}
                  alt="Asgaard sofa"
                  className="w-full h-full object-cover mix-blend-multiply"
                />
              </div>
            </div>

            {/* Right: Product Details */}
            <div className="flex flex-col">
              <h1 className="text-4xl font-medium mb-2">
                {productDetails?.title}
              </h1>
              <p className="text-2xl text-[#9F9F9F] font-medium mb-4">
                Rs.{productDetails.offeredPrice}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex text-yellow-400">
                  {/* {[...Array(4)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))} */}
                  <Star
                    size={18}
                    className="text-yellow-400"
                    fill="currentColor"
                    fillOpacity={0.5}
                  />
                </div>
                <span className="text-[#9F9F9F] text-sm border-l border-[#D9D9D9] pl-4">
                  5 Customer Review
                </span>
              </div>

              <p className="text-sm leading-relaxed mb-6 max-w-md">
                {productDetails.shortDescription}
              </p>

              {/* Size Selection */}
              <div className="mb-6">
                <span className="text-[#9F9F9F] text-sm block mb-3">Size</span>
                <div className="flex gap-3">
                  {["L", "XL", "XS"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-8 h-8 rounded-md text-xs transition-colors ${selectedSize === size ? "bg-p text-white" : "bg-[#F9F1E7] text-black hover:bg-[#B88E2F] hover:text-white"}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-8">
                <span className="text-[#9F9F9F] text-sm block mb-3">Color</span>
                <div className="flex gap-3">
                  {[
                    { name: "purple", class: "bg-[#816DFA]" },
                    { name: "black", class: "bg-black" },
                    { name: "gold", class: "bg-[#B88E2F]" },
                  ].map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full ${color.class} ${selectedColor === color.name ? "ring-2 ring-offset-2 ring-gray-400" : ""}`}
                    />
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 pb-12 border-b border-[#D9D9D9] mb-8">
                <div className="flex items-center border border-[#9F9F9F] rounded-xl px-4 py-3">
                  <button onClick={() => handleChangeQuantity("-")}>
                    <Minus />
                  </button>

                  <span className="mx-8 font-medium">{quantity}</span>
                  <button onClick={() => handleChangeQuantity("+")}>
                    <Plus />
                  </button>
                </div>
                <button
                  className="border border-black rounded-xl px-12 py-3 hover:bg-black hover:text-white transition-all"
                  onClick={handleAddToCart}
                >
                  Add To Cart
                </button>
                <button className="border border-black rounded-xl px-12 py-3 hover:bg-black hover:text-white transition-all">
                  + Compare
                </button>
                <button
                  onClick={handleAddToWishlist}
                  className="border border-black rounded-xl px-12 py-3 hover:bg-black hover:text-white transition-all"
                >
                  Add to wishlist
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className=" border-black/20 border p-5">
          <div className="flex gap-5 font-semibold text-2xl">
            <h2
              onClick={() => setSelectedTab("description")}
              className={`pb-10 cursor-pointer ${
                selectedTab == "description" && "border-b-3 border-b-green-500"
              }`}
            >
              Description
            </h2>

            <h2
              onClick={() => setSelectedTab("review")}
              className={`pb-10 cursor-pointer ${
                selectedTab == "review" && "border-b-3 border-b-green-500"
              }`}
            >
              Review
            </h2>
          </div>
          <hr className="border-black/20" />

          {/* product description */}
          <div className="pt-5">
            {selectedTab == "description" ? (
              <div>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam
                maxime sunt officia a minima praesentium nostrum necessitatibus,
                rem aliquid explicabo saepe eius! Recusandae architecto
                aspernatur ut tempora similique veritatis beatae aliquam ea
                quidem quisquam ratione, dolor nisi reprehenderit. Maiores
                distinctio, alias labore sequi eligendi inventore, est,
                provident atque facere aut animi ducimus veritatis earum natus
                laborum blanditiis! Ipsa, eius totam! Excepturi exercitationem
                hic voluptatibus dolorum repudiandae dignissimos error deleniti
                voluptas, tempore quod earum sed accusantium fugiat sequi nihil
                ut culpa alias nam modi! Sapiente nihil aliquid, distinctio
                asperiores nemo soluta deserunt facilis fugit omnis voluptatum
                illo voluptate quis quia quasi!
              </div>
            ) : (
              <div className="flex gap-5 ">
                <div className="avatar">
                  <div className="w-24 rounded-xl">
                    <img src="https://img.daisyui.com/images/profile/demo/yellingwoman@192.webp" />
                  </div>
                </div>
                <div>
                  <Rating
                    emptySymbol={<IoIosStarOutline />}
                    fullSymbol={<IoMdStar />}
                    readonly
                    initialRating={4}
                    className="text-p text-2xl"
                  />
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Id
                    molestiae laboriosam eos deserunt repellendus delectus
                    quibusdam, voluptatibus ab fuga necessitatibus laborum
                    quisquam eum odio, ipsam explicabo ducimus tempora eveniet!
                    Quos.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="pt-5 space-y-5">
          <h6 className="text-2xl font-semibold ">Packaging & Delivery</h6>
          <hr className="border-black/30 " />
          <div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur,
              laudantium est! Sunt similique sint at eos natus, consectetur
              architecto expedita voluptates, a placeat quidem recusandae nemo
              illum earum odio iste? Lorem ipsum dolor sit, amet consectetur
              adipisicing elit. Unde dolorem rem, id inventore placeat mollitia
              adipisci nobis non ex asperiores harum, quod minima dolores
              ratione quidem, dicta totam quisquam impedit?
            </p>
          </div>
        </div>
        {/* popular product */}
        <div>
          <Title title={"Related Products"} />

          <div className="col-span-2 grid  md:grid-cols-4 gap-1 md:gap-2 ">
            {productData?.products?.slice(0, 4).map((item, idx) => (
              <ProductCart key={idx} item={item} />
            ))}
          </div>

          <div className="flex items-center justify-center my-8">
            <Link to={"/shop"}>
              <button className="btn  border-p text-lg px-8 py-3 font-semibold text-p">
                Show More
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDatail;
