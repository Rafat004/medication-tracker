-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- 1. ENABLE RLS ON ALL TABLES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.caregiver_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.side_effects ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- PROFILES POLICIES
-- ==========================================

-- Users can read their own profile
CREATE POLICY "Users can view own profile" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id);

-- Users can insert their own profile (during signup)
CREATE POLICY "Users can insert own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (auth.uid() = id);

-- Caregivers can view profiles of Elders they are connected to, and vice-versa
CREATE POLICY "Users can view connected profiles"
ON public.profiles FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.caregiver_connections
        WHERE status = 'active'
        AND (
            (caregiver_id = auth.uid() AND elder_id = profiles.id) OR
            (elder_id = auth.uid() AND caregiver_id = profiles.id)
        )
    )
);

-- ==========================================
-- CAREGIVER CONNECTIONS POLICIES
-- ==========================================

-- Users can view connections they are a part of
CREATE POLICY "Users can view own connections"
ON public.caregiver_connections FOR SELECT
USING (auth.uid() = caregiver_id OR auth.uid() = elder_id);

-- Caregivers can create a new connection request
CREATE POLICY "Caregivers can insert connection"
ON public.caregiver_connections FOR INSERT
WITH CHECK (auth.uid() = caregiver_id);

-- Elders can accept/reject connections (update)
CREATE POLICY "Elders can update connection status"
ON public.caregiver_connections FOR UPDATE
USING (auth.uid() = elder_id);

-- ==========================================
-- MEDICATIONS POLICIES
-- ==========================================

-- Elders have full CRUD on their own medications
CREATE POLICY "Elders can manage own medications"
ON public.medications FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Caregivers can READ medications of connected Elders
CREATE POLICY "Caregivers can read connected elder medications"
ON public.medications FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.caregiver_connections
        WHERE status = 'active'
        AND caregiver_id = auth.uid()
        AND elder_id = medications.user_id
    )
);

-- ==========================================
-- SCHEDULES POLICIES
-- ==========================================

-- Elders have full CRUD on their own schedules
CREATE POLICY "Elders can manage own schedules"
ON public.schedules FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Caregivers can READ schedules of connected Elders
CREATE POLICY "Caregivers can read connected elder schedules"
ON public.schedules FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.caregiver_connections
        WHERE status = 'active'
        AND caregiver_id = auth.uid()
        AND elder_id = schedules.user_id
    )
);

-- ==========================================
-- SIDE EFFECTS POLICIES
-- ==========================================

-- Elders have full CRUD on their own side effects
CREATE POLICY "Elders can manage own side effects"
ON public.side_effects FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Caregivers can READ side effects of connected Elders
CREATE POLICY "Caregivers can read connected elder side effects"
ON public.side_effects FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.caregiver_connections
        WHERE status = 'active'
        AND caregiver_id = auth.uid()
        AND elder_id = side_effects.user_id
    )
);
