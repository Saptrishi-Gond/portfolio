# How to Add Your Real Photo

## Quick Guide to Replace the Placeholder Profile Image

### Step 1: Prepare Your Photo
1. Choose a high-quality headshot photo (preferably square ratio like 500x500px)
2. Save it as `your-photo.jpg` or `your-photo.png`
3. Place the image file in the `src/assets/` folder

### Step 2: Update the Hero Component
1. Open `src/components/Hero.tsx`
2. Find this line at the top:
   ```typescript
   import { useEffect, useState, useRef } from 'react';
   ```
3. Add your image import after the existing imports:
   ```typescript
   import yourPhoto from '@/assets/your-photo.jpg'; // Change to your file name
   ```

### Step 3: Replace the Placeholder
1. In the same file, find this section (around line 219):
   ```jsx
   {/* Avatar Placeholder */}
   <div className="absolute inset-6 rounded-full overflow-hidden shadow-2xl group-hover:shadow-glow transition-all duration-500 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
     <div className="w-full h-full bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 flex items-center justify-center relative">
       <div className="relative z-10 text-center">
         <User className="w-20 h-20 text-primary/80 mx-auto mb-2" />
         <Code className="w-8 h-8 text-accent/60 mx-auto mb-2" />
         <span className="text-xs text-primary/60 font-medium block">Upload Your Photo</span>
       </div>
   ```

2. Replace it with:
   ```jsx
   {/* Your Real Photo */}
   <div className="absolute inset-6 rounded-full overflow-hidden shadow-2xl group-hover:shadow-glow transition-all duration-500">
     <img
       src={yourPhoto}
       alt="Saptrishi Gond - Full Stack Developer"
       className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
     />
     <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-accent/10" />
   </div>
   ```

### Step 4: Save and Refresh
1. Save the file
2. The development server will automatically update with your photo!

---

**Note**: Make sure your photo file is properly sized (recommended: 400x400px minimum) for the best quality display.

## Alternative: Quick CSS Background Method
If you prefer a simpler approach, you can also use CSS background-image:

1. Place your photo in the `public/` folder as `my-photo.jpg`
2. Replace the placeholder div with:
   ```jsx
   <div 
     className="absolute inset-6 rounded-full overflow-hidden shadow-2xl group-hover:shadow-glow transition-all duration-500"
     style={{
       backgroundImage: 'url(/my-photo.jpg)',
       backgroundSize: 'cover',
       backgroundPosition: 'center'
     }}
   >
     <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-accent/10" />
   </div>
   ```

Your portfolio is now fully enhanced with modern animations and ready for your personal photo!