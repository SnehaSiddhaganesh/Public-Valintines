-- Create storage bucket for audio files
INSERT INTO storage.buckets (id, name, public)
VALUES ('audio', 'audio', true);

-- Allow public read access to audio files
CREATE POLICY "Public can read audio files"
ON storage.objects
FOR SELECT
USING (bucket_id = 'audio');

-- Allow authenticated users to upload audio files
CREATE POLICY "Authenticated users can upload audio"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'audio');

-- Allow authenticated users to update their uploads
CREATE POLICY "Authenticated users can update audio"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'audio');

-- Allow authenticated users to delete their uploads
CREATE POLICY "Authenticated users can delete audio"
ON storage.objects
FOR DELETE
USING (bucket_id = 'audio');