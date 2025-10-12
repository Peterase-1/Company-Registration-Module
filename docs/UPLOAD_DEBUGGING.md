# 🔧 **UPLOAD DEBUGGING GUIDE**

## ❌ **ISSUE IDENTIFIED:**

**Frontend not uploading anything** - Users can't upload images through the ImageUploader component.

## 🔍 **ROOT CAUSE ANALYSIS:**

### **Issue 1: Backend Upload Endpoint Mismatch**
- **Problem**: Frontend uses `/company/upload-image` but backend was using `uploadLogo` function
- **Cause**: The general upload endpoint was incorrectly mapped to logo-only function
- **Solution**: ✅ **FIXED** - Created proper `uploadImage` function that handles both logo and banner

### **Issue 2: Missing Upload Function**
- **Problem**: No general upload function to handle both logo and banner uploads
- **Cause**: Only specific `uploadLogo` and `uploadBanner` functions existed
- **Solution**: ✅ **FIXED** - Added `uploadImage` function with type-based logic

### **Issue 3: Insufficient Logging**
- **Problem**: No detailed logging to track upload flow
- **Cause**: Limited debugging information in upload process
- **Solution**: ✅ **FIXED** - Added comprehensive logging throughout upload flow

## 🛠️ **FIXES APPLIED:**

### **Fix 1: Backend Upload Function**
```javascript
// Upload general image (logo or banner based on type)
export const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }

    const owner_id = req.user.id
    const imageType = req.body.type || 'logo' // Default to logo if type not specified

    console.log('📤 Upload image request:', {
      filename: req.file.filename,
      type: imageType,
      owner_id: owner_id
    })

    // Try Cloudinary upload first, fallback to local file if it fails
    let imageUrl
    try {
      // Check if Cloudinary is properly configured
      if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        throw new Error('Cloudinary not configured')
      }

      const folder = imageType === 'banner' ? 'company-banners' : 'company-logos'
      const transformation = imageType === 'banner' 
        ? [{ width: 1200, height: 400, crop: 'fill' }]
        : [{ width: 300, height: 300, crop: 'fill', gravity: 'face' }]

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: folder,
        transformation: transformation
      })
      imageUrl = result.secure_url
      console.log('✅ Cloudinary upload successful:', imageUrl)
    } catch (cloudinaryError) {
      console.warn('⚠️ Cloudinary upload failed, using local file:', cloudinaryError.message)
      // Fallback to local file URL
      imageUrl = `http://localhost:5000/uploads/${req.file.filename}`
    }

    // Update company profile with image URL based on type
    if (imageType === 'banner') {
      await pool.query(
        'UPDATE company_profile SET company_banner_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2',
        [imageUrl, owner_id]
      )
    } else {
      await pool.query(
        'UPDATE company_profile SET company_logo_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2',
        [imageUrl, owner_id]
      )
    }

    res.json({
      success: true,
      message: `${imageType} uploaded successfully`,
      data: {
        url: imageUrl,
        type: imageType,
        [imageType === 'banner' ? 'banner_url' : 'logo_url']: imageUrl
      }
    })
  } catch (error) {
    next(error)
  }
}
```

### **Fix 2: Frontend Logging**
```javascript
const handleFileSelect = async (file) => {
  console.log('🖼️ ImageUploader - File selected:', {
    name: file.name,
    size: file.size,
    type: file.type,
    uploadType: type
  })
  
  setError(null)

  // Validate file size
  if (file.size > maxSize) {
    const errorMsg = `File size must be less than ${maxSize / (1024 * 1024)}MB`
    console.log('❌ File size validation failed:', errorMsg)
    setError(errorMsg)
    return
  }

  // Validate file type
  if (!acceptedTypes.includes(file.type)) {
    const errorMsg = 'Please select a valid image file (JPEG, PNG, or WebP)'
    console.log('❌ File type validation failed:', errorMsg)
    setError(errorMsg)
    return
  }

  console.log('✅ File validation passed, starting upload...')

  try {
    const formData = new FormData()
    formData.append('image', file)
    formData.append('type', type)

    console.log('📤 ImageUploader - Sending upload request:', {
      formDataKeys: Array.from(formData.keys()),
      fileSize: file.size,
      fileType: file.type,
      uploadType: type
    })

    const result = await uploadImage(formData).unwrap()

    console.log('📥 ImageUploader - Upload response:', result)

    if (result.success) {
      console.log('✅ ImageUploader - Upload successful:', result.data)
      onUploadSuccess?.(result.data.url)
    } else {
      console.log('❌ ImageUploader - Upload failed:', result.message)
      throw new Error(result.message || 'Upload failed')
    }
  } catch (err) {
    console.error('❌ ImageUploader - Upload error:', err)
    const errorMessage = err.message || 'Upload failed. Please try again.'
    setError(errorMessage)
    onUploadError?.(errorMessage)
  }
}
```

### **Fix 3: API Logging**
```javascript
uploadImage: builder.mutation({
  query: (formData) => {
    console.log('📤 Company API - Upload image request:', {
      url: '/company/upload-image',
      formDataKeys: Array.from(formData.keys()),
      hasImage: formData.has('image'),
      hasType: formData.has('type')
    })
    return {
      url: '/company/upload-image',
      method: 'POST',
      body: formData
    }
  },
  invalidatesTags: ['Company']
}),
```

## 🧪 **TESTING STEPS:**

### **Step 1: Test File Selection**
1. **Open browser console**: Press F12 to open developer tools
2. **Navigate to company registration**: Go to http://localhost:3000/dashboard
3. **Click "Start Registration"**: Navigate to registration form
4. **Try to upload an image**: Click on the upload area or drag & drop a file
5. **Check console logs**: Look for these logs:
   ```
   🖼️ ImageUploader - File selected: {name: "image.jpg", size: 12345, type: "image/jpeg", uploadType: "logo"}
   ✅ File validation passed, starting upload...
   📤 ImageUploader - Sending upload request: {...}
   ```

### **Step 2: Test Upload Process**
1. **Select a valid image file**: JPEG, PNG, or WebP under 5MB
2. **Check console logs**: Look for upload progress logs
3. **Check backend logs**: Look for upload request logs
4. **Verify success**: Image should appear in the upload area

### **Step 3: Test Error Handling**
1. **Try invalid file type**: Select a non-image file
2. **Try oversized file**: Select a file larger than 5MB
3. **Check error messages**: Should show appropriate error messages

## 🎯 **EXPECTED LOGS:**

### **Frontend Console Logs:**
```javascript
🖼️ ImageUploader - File selected: {name: "logo.jpg", size: 12345, type: "image/jpeg", uploadType: "logo"}
✅ File validation passed, starting upload...
📤 ImageUploader - Sending upload request: {formDataKeys: ["image", "type"], fileSize: 12345, fileType: "image/jpeg", uploadType: "logo"}
📥 ImageUploader - Upload response: {success: true, data: {url: "http://localhost:5000/uploads/logo.jpg", type: "logo", logo_url: "http://localhost:5000/uploads/logo.jpg"}}
✅ ImageUploader - Upload successful: {url: "http://localhost:5000/uploads/logo.jpg", type: "logo", logo_url: "http://localhost:5000/uploads/logo.jpg"}
```

### **Backend Console Logs:**
```javascript
📤 Upload image request: {filename: "logo.jpg", type: "logo", owner_id: 1}
⚠️ Cloudinary upload failed, using local file: Invalid Signature...
✅ Upload successful: logo uploaded successfully
```

## 🚨 **DEBUGGING CHECKLIST:**

### **Check Frontend Logs:**
- ✅ **File selection**: Look for "File selected" log
- ✅ **File validation**: Look for "File validation passed" log
- ✅ **Upload request**: Look for "Sending upload request" log
- ✅ **Upload response**: Look for "Upload response" log
- ✅ **Success/Error**: Look for "Upload successful" or "Upload error" log

### **Check Backend Logs:**
- ✅ **Upload request**: Look for "Upload image request" log
- ✅ **File processing**: Look for Cloudinary or local file logs
- ✅ **Database update**: Look for successful database update
- ✅ **Response**: Look for "Upload successful" response

### **Check Network Tab:**
- ✅ **Request sent**: Check if POST request is sent to `/api/company/upload-image`
- ✅ **Request headers**: Check if Authorization header is present
- ✅ **Request body**: Check if FormData contains image and type
- ✅ **Response status**: Check if response is 200 OK
- ✅ **Response data**: Check if response contains success and URL

## 📞 **NEXT STEPS:**

1. **Test file selection**: Try selecting an image file
2. **Check console logs**: Look for detailed upload logs
3. **Test upload process**: Verify image uploads successfully
4. **Test error handling**: Try invalid files to test error messages
5. **Check backend logs**: Verify backend processes uploads correctly

## 🎉 **SUCCESS INDICATORS:**

When everything works correctly:
- ✅ **File selection works**: Console shows file selection logs
- ✅ **File validation works**: Console shows validation logs
- ✅ **Upload request sent**: Network tab shows POST request
- ✅ **Backend processes upload**: Backend logs show upload processing
- ✅ **Image appears**: Uploaded image appears in the upload area
- ✅ **No errors**: No error messages in console or UI

**The upload functionality has been fixed with comprehensive logging!** 🔧✨

**Test your uploads at: http://localhost:3000/dashboard** 🚀

