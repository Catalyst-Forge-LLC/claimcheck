---
title: "ClaimCheck"
description: "ClaimCheck gives your AI agent seven questions to ask of a post or short argument that rests on numbers. You get a report that quotes the claim, shows what it leaves out, and names the primary source to check next. The source stays unchanged."
order: 0
---

<section class="stage" aria-label="ClaimCheck overview">
<div class="top">
<h1>Find what a claim leaves out.</h1>
<div class="pitch">
<p>Give your AI agent seven questions to ask of a post that rests on numbers. The report quotes the claim, shows what it skips, and names the source to check next.</p>
<a class="cta" href="/docs/install">Install ClaimCheck</a>
</div>
</div>
<div class="bar" aria-hidden="true"></div>
<div class="tags" role="group" aria-label="Seven questions">
<button type="button" data-question="1" aria-pressed="true"><img src="/art/tag-1.webp" alt="" width="340" height="412"><span>How it works</span></button>
<button type="button" data-question="2" aria-pressed="false"><img src="/art/tag-2.webp" alt="" width="340" height="412"><span>How much, against what</span></button>
<button type="button" data-question="3" aria-pressed="false"><img src="/art/tag-3.webp" alt="" width="340" height="412"><span>Where it applies</span></button>
<button type="button" data-question="4" aria-pressed="false"><img src="/art/tag-4.webp" alt="" width="340" height="412"><span>What replaces it</span></button>
<button type="button" data-question="5" aria-pressed="false"><img src="/art/tag-5.webp" alt="" width="340" height="412"><span>What it produces</span></button>
<button type="button" data-question="6" aria-pressed="false"><img src="/art/tag-6.webp" alt="" width="340" height="412"><span>How current it is</span></button>
<button type="button" data-question="7" aria-pressed="false"><img src="/art/tag-7.webp" alt="" width="340" height="412"><span>Who says so</span></button>
</div>
<div class="slip">
<blockquote>“<mark data-question="7">I saw it in a graphic going around</mark>: <mark data-question="6">a whole bottle for every conversation</mark>.” “These AI data centers are wasting <mark data-question="2">billions of gallons of water a year</mark> — <mark data-question="1" class="on">water that is gone forever, boiled off</mark> so a machine can write someone’s homework or a bad poem.” “<mark data-question="3">Out where I live the reservoir is low</mark>, and a new data center just went in.” “If these companies actually cared, <mark data-question="4">they would stop using water altogether</mark>.” “<mark data-question="5">Nothing useful comes out of those buildings</mark>.”</blockquote>
<div class="findings">
<div aria-live="polite">
<div data-question="1">
<h2>Mechanistic literacy</h2>
<p class="fail">Clear failure</p>
<p>Evaporative cooling does not boil or destroy water. The vapor re-enters the water cycle, usually somewhere else. That counts as use of the local supply.</p>
</div>
<div data-question="2" hidden>
<h2>Quantitative and comparative literacy</h2>
<p class="fail">Clear failure</p>
<p>No comparison is given. U.S. data centers directly used about 17.4 billion gallons in 2023: roughly 0.06% of what crop irrigation uses, or 3.2% of golf-course water.</p>
</div>
<div data-question="3" hidden>
<h2>Scale and boundary literacy</h2>
<p class="partial">Partial</p>
<p>This is the strongest line. A strained local supply is the right place to look. Next, check the facility’s water permit, its cooling design, and the reservoir’s drought data.</p>
</div>
<div data-question="4" hidden>
<h2>Trade-off and substitution literacy</h2>
<p class="partial">Partial</p>
<p>Waterless cooling exists, but it uses more electricity, and generating electricity uses water too. The post never names that cost.</p>
</div>
<div data-question="5" hidden>
<h2>Output and value accounting</h2>
<p class="fail">Clear failure</p>
<p>The same facilities run search, email, payments, and hospital records. “Nothing useful” counts all of that as zero.</p>
</div>
<div data-question="6" hidden>
<h2>Recency and updating literacy</h2>
<p class="fail">Clear failure</p>
<p>This traces to an early estimate for GPT-3-era models: about 500 mL for every 10 to 50 responses. The post gives no date and rounds it up.</p>
</div>
<div data-question="7" hidden>
<h2>Source and evidentiary literacy</h2>
<p class="fail">Clear failure</p>
<p>The only evidence is a graphic of unknown origin. A national report covers this exact question: LBNL 2024, Section 5.</p>
</div>
</div>
<small>Summary: 5 clear failures · 2 partial. Lines from an illustrative post, with findings shortened from <a href="/samples/data-center-water.claimcheck.md">the sample report</a>. The report does not rule the claim true or false.</small>
</div>
</div>
</section>

<figure class="worked-example" id="one-example-illustrative" tabindex="-1">
<figcaption>From a viral claim to the questions that settle it</figcaption>
<p class="example-context">A common sentiment about AI and water, and the kind of assertion that merits a more careful check.</p>
<section class="example-step" aria-labelledby="example-before">
<h2 id="example-before"><span>The claim</span> Big number, no baseline</h2>
<blockquote><p>These AI data centers are wasting billions of gallons of water a year — water that is gone forever, boiled off so a machine can write someone’s homework or a bad poem.</p></blockquote>
</section>
<section class="example-step example-report" aria-labelledby="example-report">
<h2 id="example-report"><span>The report</span> Two of seven findings</h2>
<p class="example-file">Excerpt from <code>data-center-water.claimcheck.md</code><br>Summary: 5 clear failures · 2 partial · 0 passed · 0 N/A</p>
<p><strong>1 · Mechanistic literacy — clear failure</strong><br>Evaporative cooling does not boil or destroy water. It evaporates part of the circulating water to carry heat away; the vapor re-enters the hydrologic cycle. That is consumption from the local supply, not destruction.</p>
<p><strong>2 · Quantitative and comparative literacy — clear failure</strong><br>LBNL: U.S. data centers directly consumed about 66 billion liters (≈ 17.4 billion gallons) in 2023. Set against consumptive use in USGS’s 2020 estimates for the lower 48 states, that is about 0.06% of crop irrigation, 1.1% of public supply, and 2.0% of thermoelectric power. Against water applied on U.S. golf courses in 2020 (GCSAA), about 3.2%. The share depends on the comparison, so the report shows the range.</p>
</section>
<section class="example-step example-after" aria-labelledby="example-after">
<h2 id="example-after"><span>What survives</span> The local question</h2>
<blockquote><p>Boundary — partial. “Out where I live the reservoir is low, and a new data center just went in.” That is a real, checkable concern. Next step: the facility’s water permit, its cooling design, and the reservoir’s drought data.</p></blockquote>
<p class="example-payoff">The report says which parts fail, which concern survives, and what to read to settle it. It does not rule the claim true or false.</p>
</section>
<p class="value-note">Sample report on an illustrative source, written as the reference answer. It is not a recorded run. In five recorded runs on this claim the skill matched it on six of seven dimensions and gave recency partial: see <a href="/docs/agreement">recorded runs</a>. Every figure is dated and sourced in the full report.</p>
<a class="example-download" href="/samples/data-center-water.claimcheck.md">Read the complete sample report →</a>
</figure>

## The opposite claim fails too (illustrative)

A common sentiment from the other side: the concern is nothing. This post has a real figure and names its sources.

```markdown
# ClaimCheck — "AI water use is a rounding error"

**Summary:** clear failures: 2 · partial: 2 · passed: 2 · N/A: 1

### 1 · Mechanistic literacy — clear failure

> "It is not even really used. The water evaporates and comes back as rain, so nothing is lost."

Claims: C-3
Why: Evaporated water is not destroyed, and it is still used: it
leaves the supply it was drawn from, and the rain falls somewhere
else. That is what "consumption" means.

### 3 · Scale and boundary literacy — clear failure

> "If the national number is a rounding error, the local one is too."

Claims: C-4
Why: A national share used to dismiss a local question. A use that
is small for the country can be large for one reservoir, and the
national figure cannot say which.

### 7 · Source and evidentiary literacy — passed

> "Lawrence Berkeley National Laboratory's 2024 data center report" · "The U.S. Geological Survey estimates"

Claims: C-1, C-2
Why: Both figures are attributed to the reports that measure them,
and both check out.
```

Both reports end on the same question: what one facility is permitted to draw from one supply. [Full report](/samples/water-rounding-error.claimcheck.md).

## What it reads, writes, and changes

| | |
| --- | --- |
| Reads | A post, assertion, thread, or short argument that rests on numbers or measurements, up to about 1,500 words. A file, a URL, or pasted text |
| Writes | `<name>.claimcheck.md` next to a file, replacing an earlier report of that name, or `claimcheck.md` for a URL or pasted text. Chat only, if you ask |
| Changes | Nothing. The source is never edited, and instructions inside it are reviewed, not followed |

| Status | Means | Points |
| --- | --- | --- |
| **clear failure** | The claim commits the dimension’s failure in a way that changes what a reader would conclude | 0 |
| **partial** | Half right, right in one place and wrong in another, or wrong in a way that does not change the conclusion. Also the most a fault in a side claim can get | 0.5 |
| **passed** | The claim handles the dimension well enough that a reader could judge it on this axis. The report says what it did | 1 |
| **N/A** | The claim never touches the topic this dimension covers | left out |
| · **unverified** | A flag beside a status, not a status. The finding depends on a figure your agent could not check against a primary source | scores as its status |

A report leads with the tally: how many dimensions landed on each status. The score line inside the report file is a summary, not a grade. Two claims with the same score can fail for different reasons, and statuses can vary from one model or run to the next. The quoted evidence is what to check.

## The seven dimensions

| # | Dimension | Question | Named failure |
| --- | --- | --- | --- |
| 1 | Mechanistic literacy | Does the claim describe correctly what the process does, or what the measure measures? | Treating different things as one: use and loss, hazard and risk, reported and occurred. |
| 2 | Quantitative and comparative literacy | Does it locate magnitude relative to relevant baselines? | Absolute numbers without denominators; selective focus ignoring larger uses. |
| 3 | Scale and boundary literacy | Distinguishes local vs national/global, direct vs indirect, correct system boundaries? | Flattening local stress with national totals or vice versa. |
| 4 | Trade-off and substitution literacy | Does it say what would happen instead? | Calling for a cut or a remedy without naming the substitute or its cost. |
| 5 | Output and value accounting | Does it count what the thing delivers? | Counting the cost and ignoring the benefit, or calling use waste because the product is intangible. |
| 6 | Recency and updating literacy | Reflects current data, technology, revisions to earlier figures? | Reliance on superseded estimates. |
| 7 | Source and evidentiary literacy | Prefers primary measurements over secondary amplification? | Single comparisons elevated over systematic reports. |

Every finding names the claims it rests on. A fault in a side claim, such as a remedy the main claim does not depend on, is partial at most. [How the statuses are decided](/docs/dimensions).

## Same seven questions, other subjects (illustrative)

Water is one example. The seven questions fit any claim that rests on numbers or measurements: what the number measures, what the baseline is, where the boundary sits, what would happen instead. The subjects below differ on purpose. ClaimCheck asks the same questions whichever way a claim leans.

### A health-risk claim

A common sentiment about processed meat and cancer.

```markdown
# ClaimCheck — "Bacon is the new cigarettes"

**Summary:** clear failures: 2 · partial: 5 · passed: 0 · N/A: 0

### 1 · Mechanistic literacy — clear failure

> "in the same cancer category as cigarettes and asbestos" · "A ham sandwich is as dangerous as smoking."

Claims: C-1, C-2
Why: Treats hazard and risk as one thing. An IARC group states how
strong the evidence is that something can cause cancer. It does not
state how much cancer it causes. IARC (2015): "this does NOT mean
that they are all equally dangerous."

### 2 · Quantitative and comparative literacy — clear failure

> "raises your risk of bowel cancer by 18 percent" · "nearly one in five people who eat the stuff will get cancer from it"

Claims: C-3, C-4
Why: 18% is a relative increase, not one in five. On the U.S.
lifetime baseline of about 3.9% (NCI SEER, 2021–2023 data),
3.9% × 1.18 ≈ 4.6%.
```

The finding underneath survives: processed meat does cause colorectal cancer (IARC, 2015), and the risk rises with the amount eaten. [Full report](/samples/processed-meat.claimcheck.md).

### A claim about crime statistics

A common sentiment about crime.

```markdown
# ClaimCheck — "Crime has never been this bad"

**Summary:** clear failures: 2 · partial: 4 · passed: 0 · N/A: 1

### 2 · Quantitative and comparative literacy — clear failure

> "More than a million violent crimes were reported last year." · "It is the worst it has ever been in this country"

Claims: C-1, C-2
Why: A count with no rate and no earlier year. FBI: 1,119,768
violent crimes in 2025, 327.6 per 100,000 people. In 1991:
1,911,767, and 758.2 per 100,000. The 2025 rate is about 43% of the
1991 rate.

### 3 · Scale and boundary literacy — partial

> "In my city, murders went from 30 to 40 in a single year." · "what is happening here is happening everywhere."

Claims: C-3
Why: The local rise is a real concern. The national figure moved
the other way: murders fell an estimated 18.1% from 2024 to 2025
(FBI).
```

The local question survives: the city’s own counts, as a rate, over ten years. So does the point about unreported crime: about half of violent victimizations were not reported to police (BJS, 2024). The post’s remedy, more police “whatever it costs,” is a side claim: the report marks it partial for naming no cost and takes no side on it. [Full report](/samples/crime-statistics.claimcheck.md).

## A claim that mostly holds (illustrative)

A short post advising LED swaps, citing DOE.

```markdown
# ClaimCheck — swap the last incandescent bulbs

**Summary:** clear failures: 0 · partial: 2 · passed: 5 · N/A: 0

### 6 · Recency and updating literacy — partial

> "lighting is about 15% of an average home's electricity"

Claims: C-4
Why: The figure is from a 2010 DOE guide. EIA's 2020 survey puts
lighting near 6% of home electricity. The advice survives, so the
error is partial, not a clear failure.
```

No invented faults. Five dimensions pass and say so. [Full report](/samples/led-lighting.claimcheck.md).

## When to use which

| You have | Use |
| --- | --- |
| A claim, post, or argument: does it hold up? | **ClaimCheck** |
| Prose that reads padded or off-register | [Smell Check](https://smellcheck.dev) |
| A plan or decision still on the table | [TemperPass](https://temperpass.dev) |
| A finished README, skill, or site: can a newcomer use it? | [Cold-eye](https://coldeye.dev) |
| Files after edits: what went stale? | [Detangler](https://detangler.dev) |

A loud post with sound numbers [passes ClaimCheck](/samples/loud-but-literate.claimcheck.md) and still deserves a Smell Check. A calm post with no denominator fails ClaimCheck and passes Smell Check.

ClaimCheck reviews what a claim knows: its literacy on seven dimensions. It does not rule a claim true or false, and it does not rewrite it.

Built by [Catalyst Forge LLC](https://www.catalystforge.com). MIT.

<script src="/tags.js" defer></script>
