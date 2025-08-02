import fs from 'fs';
import path from 'path';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('avatar');

    if (!file) {
      return Response.json(
        { success: false, error: 'No file uploaded' },
        { status: 400 }
      );
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return Response.json({
        success: false,
        error: 'Invalid file type. Only JPEG, PNG, and WebP are allowed.'
      }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return Response.json({
        success: false,
        error: 'File size too large. Maximum 5MB allowed.'
      }, { status: 400 });
    }

    const fileName = `avatar_${Date.now()}${path.extname(file.name)}`;
    const uploadDir = './public/uploads/avatars';
    
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, fileName);
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    fs.writeFileSync(filePath, buffer);

    return Response.json({
      success: true,
      message: 'Avatar uploaded successfully',
      data: { avatarUrl: `/uploads/avatars/${fileName}` }
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to upload avatar' },
      { status: 500 }
    );
  }
}
