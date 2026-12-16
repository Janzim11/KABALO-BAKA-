// Revision 4: search box for the building table (progressive enhancement).
// The box stays hidden if JavaScript is off, and the filter buttons still work.
(function () {
  var box = document.getElementById("q");
  if (!box) return;
  box.parentNode.hidden = false;
  var rows = document.querySelectorAll(".flt tbody tr");
  var msg = document.getElementById("res");
  function run() {
    var q = box.value.trim().toLowerCase();
    var isNumber = /^\d+$/.test(q);
    rows.forEach(function (row) {
      var match = !q || (isNumber
        ? row.cells[0].textContent.trim() === q
        : row.textContent.toLowerCase().indexOf(q) > -1);
      row.hidden = !match;
    });
    if (!q) { msg.textContent = ""; return; }
    var shown = Array.prototype.filter.call(rows, function (r) { return r.offsetParent !== null; }).length;
    msg.textContent = shown === 0
      ? "No building matches \"" + box.value.trim() + "\". Try another name or number, or clear the search."
      : shown + (shown === 1 ? " building matches." : " buildings match.");
  }
  box.addEventListener("input", run);
  document.querySelector(".pills").addEventListener("change", run);
})();
