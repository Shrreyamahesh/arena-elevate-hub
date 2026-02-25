-- ============================================
-- Enable Row Level Security on all tables
-- ============================================

ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- ============================================
-- Helper: Admin check function
-- An admin is a logged-in user whose auth email
-- exists in the admins table.
-- ============================================

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admins
    WHERE email = auth.email()
  );
$$;

-- ============================================
-- ADMINS TABLE
-- Only admins can read the admins list
-- ============================================

CREATE POLICY "Admins can read admins"
  ON admins FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- ============================================
-- EVENTS TABLE
-- Public can read, only admins can modify
-- ============================================

CREATE POLICY "Public can read events"
  ON events FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert events"
  ON events FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update events"
  ON events FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete events"
  ON events FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================
-- PROJECTS TABLE
-- Public can read, only admins can modify
-- ============================================

CREATE POLICY "Public can read projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete projects"
  ON projects FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================
-- BLOG_POSTS TABLE
-- Public can read, only admins can modify
-- ============================================

CREATE POLICY "Public can read blog_posts"
  ON blog_posts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert blog_posts"
  ON blog_posts FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update blog_posts"
  ON blog_posts FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete blog_posts"
  ON blog_posts FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================
-- COMMENTS TABLE
-- Public can read, anyone can insert,
-- only admins can update/delete
-- ============================================

CREATE POLICY "Public can read comments"
  ON comments FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert comments"
  ON comments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can update comments"
  ON comments FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete comments"
  ON comments FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================
-- LIKES TABLE
-- Public can read, anyone can insert/update
-- (users can like posts), only admins can delete
-- ============================================

CREATE POLICY "Public can read likes"
  ON likes FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert likes"
  ON likes FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can update likes"
  ON likes FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins can delete likes"
  ON likes FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================
-- CONTACT_MESSAGES TABLE
-- Anyone can insert, only admins can read/update/delete
-- ============================================

CREATE POLICY "Anyone can insert contact_messages"
  ON contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can read contact_messages"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update contact_messages"
  ON contact_messages FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete contact_messages"
  ON contact_messages FOR DELETE
  TO authenticated
  USING (public.is_admin());
