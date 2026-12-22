// Pick a brass tag: its finding shows, and the words it is about light up.
// The page is complete without this file; it opens on the first question.
const stage = document.querySelector('.stage');
if (stage) {
	const tags = [...stage.querySelectorAll('.tags button')];
	for (const tag of tags) {
		tag.addEventListener('click', () => {
			const { question } = tag.dataset;
			for (const other of tags) other.setAttribute('aria-pressed', String(other === tag));
			for (const mark of stage.querySelectorAll('mark')) mark.classList.toggle('on', mark.dataset.question === question);
			for (const finding of stage.querySelectorAll('.findings [data-question]')) finding.hidden = finding.dataset.question !== question;
		});
	}
}
