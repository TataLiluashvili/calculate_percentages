var monthly;
      var Total;

      var sum;
      var pro;
      var year;
      var tvis_procenti;
      var tve;

      const button = document.getElementById("button");

      const mountly_payment = document.getElementById("mountly_payment");
      const total_payment = document.getElementById("total_payment");

      const results = document.getElementById("results");
      const defolt = document.getElementById("defolt");

      const all_sum = document.getElementById("all_sum");
      const time_year = document.getElementById("time_year");
      const procent = document.getElementById("procent");

      const depoziti = document.getElementById("depoziti");
      const sesxi = document.getElementById("sesxi");

      const eror1 = document.getElementById("eror1");
      const eror2 = document.getElementById("eror2");
      const eror3 = document.getElementById("eror3");
      const eror4 = document.getElementById("eror4");

      const radio_buttons = document.getElementById("radio_buttons");
      const radio_buttons1 = document.getElementById("radio_buttons1");
      all_sum.addEventListener("input", (e) => {
        sum = e.target.value;
      });

      time_year.addEventListener("input", (e) => {
        year = e.target.value;
      });

      procent.addEventListener("input", (e) => {
        pro = e.target.value;
      });

      button.addEventListener("click", () => {
        if (
          (sesxi.checked === false && depoziti.checked === false) ||
          all_sum.value === "" ||
          time_year.value === "" ||
          procent.value === ""
        ) {
          if (all_sum.value === "") {
            all_sum.classList.add("erori");
            eror1.style.display = "block";
          }

          if (procent.value === "") {
            procent.classList.add("erori");
            eror3.style.display = "block";
          }
          if (time_year.value === "") {
            time_year.classList.add("erori");
            eror2.style.display = "block";
          }
          if (sesxi.checked === false && depoziti.checked === false) {
            radio_buttons.classList.add("erori");
            radio_buttons1.classList.add("erori");
            eror4.style.display = "block";
          }

          console.log("აირჩიე რა გინდა");

          return;
        }

        if (depoziti.checked === true) {
          procenti = pro / 100;
          tve = year * 12;
          monthly = (sum * procenti) / tve;
          Total = monthly * tve;
        }

        if (sesxi.checked === true) {
          tvis_procenti = pro / (12 * 100);
          tve = year * 12;
          monthly =
            (sum * tvis_procenti * Math.pow(1 + tvis_procenti, tve)) /
            (Math.pow(1 + tvis_procenti, tve) - 1);

          Total = monthly * tve;
        }

        defolt.style.display = "none";
        results.style.display = "block";

        mountly_payment.textContent = "£" + monthly;
        total_payment.textContent = "£" + Total;
        console.log();
      });