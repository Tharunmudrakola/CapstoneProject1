import { useForm } from "react-hook-form"
import axios from "axios"
import { useNavigate } from "react-router-dom"

import {
  pageBackground,
  pageWrapper,
  formCard,
  formTitle,
  inputClass,
  formGroup,
  submitBtn,
  labelClass
} from "../styles/common"

function Register() {

  const { register, handleSubmit, formState: { errors } } = useForm()
  const navigate = useNavigate()

  // function to compress image
  const compressImage = (file) => {
    return new Promise((resolve) => {

      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      const img = new Image()

      img.onload = () => {

        const MAX_WIDTH = 300
        const scaleSize = MAX_WIDTH / img.width

        canvas.width = MAX_WIDTH
        canvas.height = img.height * scaleSize

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.6)

        resolve(compressedBase64)
      }

      img.src = URL.createObjectURL(file)
    })
  }

  const onUserRegister = async (newUser) => {

    try {

      let { role, profile, ...userObj } = newUser

      const file = profile[0]

      // check image size (max 2MB)
      if (file.size > 2000000) {
        alert("Image must be less than 2MB")
        return
      }

      // compress image
      const compressedImage = await compressImage(file)

      userObj.profileImageUrl = compressedImage

      let url = ""

      if (role === "user") {
        url = "http://localhost:4000/user-api/users"
      }

      if (role === "author") {
        url = "http://localhost:4000/author-api/users"
      }

      const resObj = await axios.post(url, userObj)

      console.log("response:", resObj)

      if (resObj.status === 200 || resObj.status === 201) {
        navigate("/login")
      }

    } catch (error) {
      console.log("Registration error:", error)
    }

  }

  return (

    <div className={pageBackground}>
      <div className={pageWrapper}>

        <form
          onSubmit={handleSubmit(onUserRegister)}
          className={formCard}
        >

          <h1 className={formTitle}>Register</h1>

          {/* Role */}
          <div className={formGroup}>

            <label className={labelClass}>Select Role</label>

            <div className="flex gap-6 mt-2">

              <label>
                <input
                  type="radio"
                  value="user"
                  {...register("role", { required: "Role is required" })}
                />
                <span className="ml-2">User</span>
              </label>

              <label>
                <input
                  type="radio"
                  value="author"
                  {...register("role", { required: "Role is required" })}
                />
                <span className="ml-2">Author</span>
              </label>

            </div>

            {errors.role && (
              <p className="text-red-500 text-sm">{errors.role.message}</p>
            )}

          </div>

          {/* First Name */}
          <div className={formGroup}>
            <input
              type="text"
              placeholder="First Name"
              className={inputClass}
              {...register("firstName", { required: "First name is required" })}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName.message}</p>
            )}
          </div>

          {/* Last Name */}
          <div className={formGroup}>
            <input
              type="text"
              placeholder="Last Name"
              className={inputClass}
              {...register("lastName", { required: "Last name is required" })}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm">{errors.lastName.message}</p>
            )}
          </div>

          {/* Email */}
          <div className={formGroup}>
            <input
              type="email"
              placeholder="Email"
              className={inputClass}
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className={formGroup}>
            <input
              type="password"
              placeholder="Password"
              className={inputClass}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters"
                }
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          {/* Profile Image */}
          <div className={formGroup}>

            <label className={labelClass}>Profile Image</label>

            <input
              type="file"
              accept="image/*"
              className={inputClass}
              {...register("profile", { required: "Profile image required" })}
            />

            {errors.profile && (
              <p className="text-red-500 text-sm">{errors.profile.message}</p>
            )}

          </div>

          {/* Submit */}
          <button className={submitBtn}>
            Register
          </button>

        </form>

      </div>
    </div>
  )
}

export default Register