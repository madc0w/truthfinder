function highlightBWords() {
	const regex = /\b\w*[Bb]\w*\b/g;

	function walk(node) {
		if (node.nodeType === 3) {
			// Text node
			const parent = node.parentNode;
			if (regex.test(node.nodeValue)) {
				const span = document.createElement('span');
				span.innerHTML = node.nodeValue.replace(
					regex,
					(match) =>
						`<span style="background-color: yellow; color: black;">${match}</span>`
				);
				parent.replaceChild(span, node);
			}
		} else {
			for (let i = 0; i < node.childNodes.length; i++) {
				walk(node.childNodes[i]);
			}
		}
	}

	walk(document.body);
}

highlightBWords();
