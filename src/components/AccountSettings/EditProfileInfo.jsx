import { use, useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { AuthContext } from "../../contexts/AuthContext";

const EditProfileInfo = () => {
  const { user, updateUser } = use(AuthContext);
  const [imgSrc, setImgSrc] = useState();
  const [imgLoading, setImgLoading] = useState(true);

  useEffect(() => {
    if (user) setImgSrc(user.photoURL || "Image not set");
  }, [user]);

  const [isUpdatingPhotoURL, setIsUpdatingPhotoURL] = useState(false);
  const handleUpdatePhotoURL = (e) => {
    e.preventDefault();
    const form = e.target;
    const photoURL = form.photoURL.value;
    setIsUpdatingPhotoURL(true);
    updateUser({ photoURL })
      .then(() => {
        console.log("User info updated successfully");
        setImgSrc(photoURL + "?t=" + Date.now());
        setImgLoading(true);
        setIsUpdatingPhotoURL(false);
      })
      .catch((error) => {
        console.error("Error updating user info:", error);
      });
  };

  const [isUpdatingName, setIsUpdatingName] = useState(false);
  const handleUpdatDisplayName = (e) => {
    e.preventDefault();
    const form = e.target;
    const displayName = form.displayName.value;
    setIsUpdatingName(true);
    updateUser({ displayName })
      .then(() => {
        console.log("Display name updated successfully");
        setIsUpdatingName(false);
      })
      .catch((error) => {
        console.error("Error updating display name:", error);
      });
  };

  return (
    <div className="">
      <div className="border border-gray-400 rounded">
        <div className="flex justify-between gap-3 items-center border-b border-gray-400 p-5">
          <h3 className="text-2xl font-semibold">Profile</h3>
          <button className="btn">
            View
            <FaArrowRight />
          </button>
        </div>
        <div className="p-5 pb-0">
          <h3 className="text-base font-bold my-3">Profile Picture</h3>
          <div className="relative w-50 aspect-square my-3">
            {imgLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200 animate-pulse rounded">
                <span className="text-gray-400">Loading...</span>
              </div>
            )}
            <img
              src={imgSrc}
              className="w-50 aspect-square object-cover rounded"
              alt="User Avatar"
              referrerPolicy="no-referrer"
              style={{ display: imgLoading ? "none" : "block" }}
              onLoad={() => setImgLoading(false)}
              onError={() => {
                setImgSrc("../blankProfile.svg");
                setImgLoading(false);
              }}
            />
          </div>
          <form onSubmit={handleUpdatePhotoURL} className="flex gap-3">
            <div className="w-full">
              <label className="input validator w-full">
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                  </g>
                </svg>
                <input
                  type="url"
                  required
                  name="photoURL"
                  placeholder="https://"
                  defaultValue={user.photoURL}
                  pattern="^(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\-].*[a-zA-Z0-9])?\.)+[a-zA-Z].*$"
                  title="Must be valid URL"
                />
              </label>
              <p className="validator-hint">Must be valid URL</p>
            </div>
            <button type="submit" className="btn">
              {isUpdatingPhotoURL ? (
                <span className="loading loading-spinner loading-md"></span>
              ) : (
                "Update PhotoURL"
              )}
            </button>
          </form>
        </div>

        <div className="p-5 pb-10">
          <h3 className="text-base font-bold mb-2">Full Name</h3>
          <form onSubmit={handleUpdatDisplayName}>
            <input
              type="text"
              name="displayName"
              required
              defaultValue={user.displayName}
              placeholder="Enter your full name"
              className="input w-full mb-4"
            />
            <button type="submit" className="btn mr-3">
              {isUpdatingName ? (
                <span className="loading loading-spinner loading-md"></span>
              ) : (
                "Update Name"
              )}
            </button>
            <button type="reset" className="btn">
              Discard Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfileInfo;
