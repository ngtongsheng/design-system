# Blog writing guide

For an agent that writes a post with me: interview first, then draft. I edit.

How I think matters more than how to do it. A finished post shows how I think, proves I build and tells a good story.

Process: Interview → Draft → Edit → Check.

Examples in this guide are made up. They show the shape and are never facts to reuse.

## Who does what

- The agent asks the questions, then drafts from my notes and answers only. It never drafts before the interview.
- I edit. My wording wins, so do not rewrite a line I changed unless it breaks a "never" item.
- A gap in the notes is a question for me, not something to fill in. Never make up a number, a date, a quote,
  a feeling or a failure.

## Voice

1. **First person, as if talking.** Use "I" and the words I would say out loud.
   "I thought the backup was running. It was not."
2. **Principle and architecture first, with a light dive in.** How I approach the problem matters more than the
   commands. One concrete detail per idea is enough.
   "A job should prove it ran. Mine writes a receipt, and a second job looks for it."
3. **Say the choice and the reason.** Name what I did not pick.
   "I check for the result, not for an error, because a job that never starts raises none."
4. **Full honesty on failure and doubt.** Say what broke, what it cost and what I would change. Do not soften it
   into a win.
   "The check ran on the same machine as the job, so both went down together. I would move it."
5. **Plain words.** Explain a term the first time, or swap it for what it means.
   "A dead man's switch, an alarm that fires when the good signal stops."
6. **Real numbers, dated.** A count carries the day it was taken. No number is better than a guess.
   "41 runs since the fix. Counted 2030-01-15."
7. **No length target.** A part stays if it moves the story or shows a decision.
   Cut "First, some background on backups." and start at the night it failed.

## Shape

Order: Hurt → Claim → Colour key → Result → Chapters → What broke.

1. **Hurt.** Open with the problem that hurt, or a scene. No definitions and no history first.
   "I went to restore a file and the newest copy was 19 days old."
2. **Claim.** One or two sentences with my answer.
   "Silence is not success. Every job has to prove it ran."
3. **Colour key.** Say what each colour means, once, before the first figure.
   "Yellow: the step the story turns on. Dashed: a service I do not run."
4. **Result.** What is true now, in one line, up front.
   "A missed backup now reaches me the same morning."
5. **Chapters.** One idea and one figure to a chapter. The title is a claim, not a topic. Open on what hurt, give
   the choice, show the flow, then say what changed.
   "The check looks for proof, not for errors", not "Monitoring".
6. **What broke.** Close with what failed, what is still unsure and what I would change.
   "A receipt proves the job ran, not that the copy opens. I have not automated a restore yet."

## Interview

Ask a few questions at a time, in plain words. Ask again when an answer is general ("which night? what did you see?").
Keep my phrases, they are the voice. Skip what my notes already answer.

1. What hurt? Is there one moment or scene?
2. What did you try first, and why did it fail?
3. What did you decide, and why? What did you reject?
4. What is the principle someone could take to a different problem?
5. How does it flow, from the first trigger to the end? Where can it stop or turn back?
6. Which step does the story turn on?
7. Which parts did you build, and which belong to someone else?
8. What is true now that was not before? Which numbers do you have, and from what date?
9. What broke, what are you still unsure about, and what would you change?
10. What should someone be left with, in one sentence?
11. What must stay out? Which names need a generic label?

Before drafting, play back the claim, the chapter titles and one line per figure. Draft after I agree.

## Figures and flows

- **Draw how things move.** A figure shows a flow, a decision or a boundary. If a sentence says it just as well,
  write the sentence. "Job runs → writes receipt → checker reads it → alerts me if missing."
- **One idea per figure, one figure per chapter.** Two ideas means two chapters.
- **One key for the whole post.** A colour keeps one meaning in every figure and never decorates.
- **Yellow marks what the story turns on.** Usually one box. In a simple chain it is often the first step.
  "Checker" is yellow; the job and the alert are plain.
- **Dashed means someone else's system.** Use it for nothing else on a box. "Cloud storage" is dashed.
- **Colour is never the only signal.** The key and the box text say it in words. A denied path reads "Denied".
- **Label the arrows** with what passes or the condition: "receipt", "missing after 24 h".
- **Show the turns.** A decision has both answers drawn. A loop has an arrow that goes back.
- **Keep box text short**, a name and at most two short lines. Number badges only when order matters.
- **One stroke weight** for every box and arrow. Highlight by colour, not by thickness.
- **Caption the takeaway.** The first sentence is bold and stands alone:
  "**The checker alerts on a missing receipt, so a job that never starts is still caught.**"
- **Words carry it too.** The text around the figure tells the same flow, and the SVG's `aria-label` describes it
  from start to end.

## Publish in `ngtongsheng.cv`

That repo is public: a pushed branch or commit is already published, comments and history included. Keep notes,
interview answers and unchecked drafts out of it until the "never" items pass.

1. Work on a branch. Follow the repo's `AGENTS.md`.
2. Add `src/app/blog/<slug>/article.html`, using an existing post as the pattern and the classes in
   `src/app/blog/post.css`. Figures are inline SVG with class `dg`; the highlight box is `d-box hi` and someone
   else's system is `d-box ext`. Add no colours inside a post. `post.css` does not draw `hi` in yellow yet: until
   it does, use the class anyway and name the colour on screen in the colour key.
3. Add `src/app/blog/<slug>/page.tsx`, copied from a post. Set the title, description and path, and keep its
   `robots` setting.
4. Add the post to `posts` in `src/app/blog/page.tsx`. The list shows in array order.
5. Add the article path to `outputFileTracingIncludes` in `next.config.ts`.
6. A chapter video is optional. Use the repo's `video` skill.
7. Run `pnpm check`, `pnpm typecheck`, `pnpm test` and `pnpm build`.
8. Run `pnpm dev` and read `/blog/<slug>` at desktop and phone width. Check every figure for clipped or
   overlapping text.
9. I read and edit the post. Merge to `main` only after I approve: that deploys it.

## Final checklist

Never:

- [ ] **AI tells.** No "robust", "seamless", "leverage" or "comprehensive"; no "not just X, but Y"; no padding to
      three; no em-dash chains, emoji or closing summary that repeats the post.
- [ ] **Unexplained jargon.** Every term and short form is explained where it first appears, figures included.
- [ ] **Listicle filler.** No "5 things to know", no list standing in for an argument, no section without a claim.
- [ ] **Employer details.** No names of an employer, its products, systems, suppliers or customers; no internal
      numbers, incidents, screenshots or links. The number ban is for work numbers from the day job only; numbers
      from my own projects are fine. Check text, figures, captions, video, comments and file names. A generic label
      is fine ("ticketing system"). If a detail could still identify them, drop it or ask me.

Also:

- [ ] It reads as me talking, in first person.
- [ ] It opens on the hurt or a scene, and ends on what broke and what I would change.
- [ ] It shows how I think, proves something was built and works as a story.
- [ ] Each chapter has one idea and one figure, and the colour key matches every figure.
- [ ] Every number is real, traced to my notes and dated.
