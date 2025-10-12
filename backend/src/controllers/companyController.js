import pool from '../config/database.js'
import cloudinary from '../config/cloudinary.js'
import createError from 'http-errors'
import multer from 'multer'
import path from 'path'
import fs from 'fs'

// Register company
export const registerCompany = async (req, res, next) => {
  try {
    console.log('📝 Company registration request body:', req.body)
    console.log('👤 User ID:', req.user.id)

    const {
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      industry,
      founded_date,
      description,
      social_links
    } = req.body

    // Convert social_links to JSON string if it's an object
    const socialLinksJson = typeof social_links === 'object'
      ? JSON.stringify(social_links)
      : social_links

    const owner_id = req.user.id

    // Check if company already exists for this user
    const existingCompany = await pool.query(
      'SELECT id FROM company_profile WHERE owner_id = $1',
      [owner_id]
    )

    if (existingCompany.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Company profile already exists for this user'
      })
    }

    // Create company profile
    const companyResult = await pool.query(
      `INSERT INTO company_profile (
        owner_id, company_name, company_website, industry_type, year_of_establishment, 
        about_company, social_links, address
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
      RETURNING *`,
      [
        owner_id, company_name, website, industry, founded_date,
        description, socialLinksJson, address
      ]
    )

    const company = companyResult.rows[0]

    res.status(201).json({
      success: true,
      message: 'Company profile created successfully',
      data: company
    })
  } catch (error) {
    console.error('❌ Company registration error:', error)
    console.error('❌ Error details:', {
      message: error.message,
      code: error.code,
      detail: error.detail,
      hint: error.hint
    })
    next(error)
  }
}

// Get company profile
export const getCompanyProfile = async (req, res, next) => {
  try {
    const owner_id = req.user.id

    const companyResult = await pool.query(
      'SELECT * FROM company_profile WHERE owner_id = $1',
      [owner_id]
    )

    if (companyResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Company profile not found'
      })
    }

    const company = companyResult.rows[0]

    // Map database fields to frontend expected field names
    const mappedCompany = {
      id: company.id,
      company_name: company.company_name,
      industry: company.industry_type,
      website: company.company_website,
      founded_date: company.year_of_establishment,
      description: company.about_company,
      address: company.address,
      social_links: company.social_links,
      logo_url: company.company_logo_url,
      banner_url: company.company_banner_url,
      created_at: company.created_at,
      updated_at: company.updated_at
    }

    res.json({
      success: true,
      data: mappedCompany
    })
  } catch (error) {
    next(error)
  }
}

// Update company profile
export const updateCompanyProfile = async (req, res, next) => {
  try {
    console.log('📝 Update company profile request body:', req.body)
    const owner_id = req.user.id

    const {
      company_name,
      industry,
      description,
      founded_date,
      website,
      address,
      social_links,
      logo_url,
      banner_url
    } = req.body

    // Convert social_links to JSON string if it's an object
    const socialLinksJson = typeof social_links === 'object'
      ? JSON.stringify(social_links)
      : social_links

    // Update company profile with mapped field names
    const companyResult = await pool.query(
      `UPDATE company_profile SET 
        company_name = $2,
        industry_type = $3,
        about_company = $4,
        year_of_establishment = $5,
        company_website = $6,
        address = $7,
        social_links = $8,
        company_logo_url = $9,
        company_banner_url = $10,
        updated_at = CURRENT_TIMESTAMP 
       WHERE owner_id = $1 RETURNING *`,
      [
        owner_id, company_name, industry, description, founded_date,
        website, address, socialLinksJson, logo_url, banner_url
      ]
    )

    if (companyResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Company profile not found'
      })
    }

    const company = companyResult.rows[0]

    // Map database fields to frontend expected field names
    const mappedCompany = {
      id: company.id,
      company_name: company.company_name,
      industry: company.industry_type,
      website: company.company_website,
      founded_date: company.year_of_establishment,
      description: company.about_company,
      address: company.address,
      social_links: company.social_links,
      logo_url: company.company_logo_url,
      banner_url: company.company_banner_url,
      created_at: company.created_at,
      updated_at: company.updated_at
    }

    res.json({
      success: true,
      message: 'Company profile updated successfully',
      data: mappedCompany
    })
  } catch (error) {
    console.error('❌ Update company profile error:', error)
    next(error)
  }
}

// Upload company logo
export const uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }

    const owner_id = req.user.id

    // Try Cloudinary upload first, fallback to local file if it fails
    let logoUrl
    try {
      // Check if Cloudinary is properly configured
      if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        throw new Error('Cloudinary not configured')
      }

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'company-logos',
        transformation: [
          { width: 300, height: 300, crop: 'fill', gravity: 'face' }
        ]
      })
      logoUrl = result.secure_url
      console.log('✅ Cloudinary upload successful:', logoUrl)
    } catch (cloudinaryError) {
      console.warn('⚠️ Cloudinary upload failed, using local file:', cloudinaryError.message)
      // Fallback to local file URL
      logoUrl = `http://localhost:5000/uploads/${req.file.filename}`
    }

    // Update company profile with logo URL
    await pool.query(
      'UPDATE company_profile SET company_logo_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2',
      [logoUrl, owner_id]
    )

    res.json({
      success: true,
      message: 'Logo uploaded successfully',
      data: {
        logo_url: logoUrl,
        company_logo_url: logoUrl
      }
    })
  } catch (error) {
    next(error)
  }
}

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

// Upload company banner
export const uploadBanner = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }

    const owner_id = req.user.id

    // Try Cloudinary upload first, fallback to local file if it fails
    let bannerUrl
    try {
      // Check if Cloudinary is properly configured
      if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        throw new Error('Cloudinary not configured')
      }

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'company-banners',
        transformation: [
          { width: 1200, height: 400, crop: 'fill' }
        ]
      })
      bannerUrl = result.secure_url
      console.log('✅ Cloudinary upload successful:', bannerUrl)
    } catch (cloudinaryError) {
      console.warn('⚠️ Cloudinary upload failed, using local file:', cloudinaryError.message)
      // Fallback to local file URL
      bannerUrl = `http://localhost:5000/uploads/${req.file.filename}`
    }

    // Update company profile with banner URL
    await pool.query(
      'UPDATE company_profile SET company_banner_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2',
      [bannerUrl, owner_id]
    )

    res.json({
      success: true,
      message: 'Banner uploaded successfully',
      data: {
        banner_url: bannerUrl,
        company_banner_url: bannerUrl
      }
    })
  } catch (error) {
    next(error)
  }
}

// Upload company logo
export const uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }

    const owner_id = req.user.id

    // Try Cloudinary upload first, fallback to local file if it fails
    let logoUrl
    try {
      // Check if Cloudinary is properly configured
      if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        throw new Error('Cloudinary not configured')
      }

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'company-logos',
        transformation: [
          { width: 400, height: 400, crop: 'fill' }
        ]
      })
      logoUrl = result.secure_url
      console.log('✅ Cloudinary upload successful:', logoUrl)
    } catch (cloudinaryError) {
      console.warn('⚠️ Cloudinary upload failed, using local file:', cloudinaryError.message)
      // Fallback to local file URL
      logoUrl = `http://localhost:5000/uploads/${req.file.filename}`
    }

    // Update company profile with logo URL
    await pool.query(
      'UPDATE company_profile SET company_logo_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2',
      [logoUrl, owner_id]
    )

    res.json({
      success: true,
      message: 'Logo uploaded successfully',
      data: {
        logo_url: logoUrl,
        company_logo_url: logoUrl
      }
    })
  } catch (error) {
    next(error)
  }
}

// Upload image (generic endpoint for both logo and banner)
export const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }

    const owner_id = req.user.id
    const { type } = req.body // 'logo' or 'banner'

    if (!type || !['logo', 'banner'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'Type must be either "logo" or "banner"'
      })
    }

    // Try Cloudinary upload first, fallback to local file if it fails
    let imageUrl
    try {
      // Check if Cloudinary is properly configured
      if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
        throw new Error('Cloudinary not configured')
      }

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: `company-${type}s`,
        transformation: type === 'logo' 
          ? [{ width: 400, height: 400, crop: 'fill' }]
          : [{ width: 1200, height: 400, crop: 'fill' }]
      })
      imageUrl = result.secure_url
      console.log('✅ Cloudinary upload successful:', imageUrl)
    } catch (cloudinaryError) {
      console.warn('⚠️ Cloudinary upload failed, using local file:', cloudinaryError.message)
      // Fallback to local file URL
      imageUrl = `http://localhost:5000/uploads/${req.file.filename}`
    }

    // Update company profile with image URL
    const columnName = type === 'logo' ? 'company_logo_url' : 'company_banner_url'
    await pool.query(
      `UPDATE company_profile SET ${columnName} = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2`,
      [imageUrl, owner_id]
    )

    res.json({
      success: true,
      message: `${type.charAt(0).toUpperCase() + type.slice(1)} uploaded successfully`,
      data: { url: imageUrl }
    })
  } catch (error) {
    next(error)
  }
}
