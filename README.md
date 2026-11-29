# credit-card-fraud-detection

Numbers that all agree: the confusion matrix (TP 86 / FP 9 / FN 12) produces exactly the precision, recall and F1 shown. The cost table matches the cost assumptions (€122 per missed fraud, €25 per false alert). The threshold chart works out the cost-optimal threshold (about 0.40) live.
How to explain it in 30 seconds: follow the page from top to bottom. Start with the TL;DR (problem → approach → result → impact), then point to the threshold chart. It shows you optimised for business cost, not accuracy.
Customising it: to use your own model results, edit MODELS, CM, FEATURES and HOURLY at the top of script.js. The charts redraw from those values. The text figures (KPIs, TL;DR, cost table, pop-up explanations) are written into the HTML and the language dictionaries, so update those by hand too. Replace the # buttons with your GitHub or notebook link.

The numbers are fictive and purely illustrative.
