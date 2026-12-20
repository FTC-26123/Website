CREATE TABLE public.team_memberships (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.team_memberships TO authenticated;
GRANT ALL ON public.team_memberships TO service_role;

ALTER TABLE public.team_memberships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view their own membership"
ON public.team_memberships
FOR SELECT
TO authenticated
USING (user_id = (select auth.uid()));

INSERT INTO public.team_memberships (user_id)
SELECT id FROM auth.users
ON CONFLICT (user_id) DO NOTHING;

DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Team members can view profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.team_memberships
    WHERE team_memberships.user_id = (select auth.uid())
  )
);

DROP POLICY IF EXISTS "Authenticated users can view all meeting logs" ON public.meeting_logs;
CREATE POLICY "Team members can view all meeting logs"
ON public.meeting_logs
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.team_memberships
    WHERE team_memberships.user_id = (select auth.uid())
  )
);

DROP POLICY IF EXISTS "Authenticated users can delete goals" ON public.season_goals;
DROP POLICY IF EXISTS "Authenticated users can update goals" ON public.season_goals;
DROP POLICY IF EXISTS "Authenticated users can view all goals" ON public.season_goals;

CREATE POLICY "Team members can delete goals"
ON public.season_goals
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.team_memberships
    WHERE team_memberships.user_id = (select auth.uid())
  )
);

CREATE POLICY "Team members can update goals"
ON public.season_goals
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.team_memberships
    WHERE team_memberships.user_id = (select auth.uid())
  )
);

CREATE POLICY "Team members can view all goals"
ON public.season_goals
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.team_memberships
    WHERE team_memberships.user_id = (select auth.uid())
  )
);

DROP POLICY IF EXISTS "Authenticated users can delete tasks" ON public.individual_tasks;
DROP POLICY IF EXISTS "Authenticated users can update tasks" ON public.individual_tasks;
DROP POLICY IF EXISTS "Authenticated users can view all tasks" ON public.individual_tasks;

CREATE POLICY "Team members can delete tasks"
ON public.individual_tasks
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.team_memberships
    WHERE team_memberships.user_id = (select auth.uid())
  )
);

CREATE POLICY "Team members can update tasks"
ON public.individual_tasks
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.team_memberships
    WHERE team_memberships.user_id = (select auth.uid())
  )
);

CREATE POLICY "Team members can view all tasks"
ON public.individual_tasks
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.team_memberships
    WHERE team_memberships.user_id = (select auth.uid())
  )
);