function Principal() {
	$(".principal[enlace='news']").trigger("click");
}

﻿	function distribuyePrincipales() {
		$("area").each(function(indice, elemento) {
			$(elemento).attr("opcion",opcionesPrincipales[Math.floor(Math.random()*opcionesPrincipales.length)]);
			$(elemento).attr("tipo","principal");
			});
	};
	
	function distribuyeProyectos() {
		$("area").each(function(indice, elemento) {
			$(elemento).attr("opcion",opcionesProyectos[Math.floor(Math.random()*opcionesProyectos.length)]);
			$(elemento).attr("tipo","proyecto");
			});
	};
	
	$(".principales").html(cadenaPrincipales);
	distribuyePrincipales();
	$(".anos").html(cadenaAnos);
	$(".anos").hide();
	$(".proyectos").html(cadenaProyectos);
	ocultarProyectos();	
	$('[enlace=news]').addClass("seleccionado");
	$(".bio").hide();
	
	$("[enlace='proyectos']").click(function seleccionProyectos(){
		$(".principal").removeClass("seleccionado");
		$(this).addClass("seleccionado");
		$(".bio").hide();
		$(".Noticias").hide();
		$(".anos").show();
		var anoSeleccionado = $(".ano").filter(":first").attr('enlace');
		$(".proyectos").html(proyectosPorAno[anoSeleccionado]);	
		$(".proyectos").show();	
		
		$(".ano").removeClass("seleccionado");
		$(".ano").filter(":first").addClass("seleccionado");
		
		var proyectoSeleccionado = $(".proyecto").filter(":first").attr('enlace');		
		mostrarProyecto(proyectoSeleccionado);	
	});
	
	$("[enlace='news']").click(function seleccionProyectos(){
		$(".principal").removeClass("seleccionado");
		$(this).addClass("seleccionado");
		ocultarProyectos();
		$(".anos").hide();		
		$(".bio").hide();
		$(".Noticias").show();
	});
	
	$("[enlace='bio']").click(function seleccionProyectos(){
		$(".principal").removeClass("seleccionado");
		$(this).addClass("seleccionado");
		ocultarProyectos();
		$(".anos").hide();				
		$(".Noticias").hide();
		$(".bio").show();
	});
	
	$(".ano").click(function seleccionAno(){
		$(".ano").removeClass("seleccionado");
		$(this).addClass("seleccionado");
		
		var anoSeleccionado = $(this).attr("enlace");
		$(".proyectos").html(proyectosPorAno[anoSeleccionado]);	
				
		$(".proyecto").click(function seleccionProyecto(){
			$(".proyecto").removeClass("seleccionado");
			$(this).addClass("seleccionado");
			mostrarProyecto($(this).attr("enlace"));		
		});
		
		var proyectoSeleccionado = $(".proyecto").filter(":first").attr('enlace');		
		mostrarProyecto(proyectoSeleccionado);		
	});
		
	$( ".principal" ).hover( function() { 
							$(".principal").removeClass("preseleccionado");
							$(this).addClass("preseleccionado");
							}, 
				   function() {
							$(this).removeClass("preseleccionado");
							}
				 );
	
	$(".proyecto").click(function seleccionProyecto(){
		$(".proyecto").removeClass("seleccionado");
		$(this).addClass("seleccionado");
		mostrarProyecto($(this).attr("enlace"));		
	});	
	
	$( ".proyecto" ).hover( function() { 
							$(".proyecto").removeClass("preseleccionado");
							$(this).addClass("preseleccionado");
							}, 
				   function() {
							$(this).removeClass("preseleccionado");
							}
				 );
				 
	$( ".ano" ).hover( function() { 
							$(".ano").removeClass("preseleccionado");
							$(this).addClass("preseleccionado");
							}, 
				   function() {
							$(this).removeClass("preseleccionado");
							}
				 );
				 
	
				
	
				 	
	
	$(".avanzaImgProyecto").click(function pasarSigImgProyecto(){		
		imgSelecionada++;
		var imgsProyectoSel = proyectos[$(".nombreProyecto").text()].imgs;// imgsProyectos[$(".nombreProyecto").text()];	
		if (imgSelecionada < imgsProyectoSel.length){
			$(".avanzaImgProyecto").show();
		} else {
			$(".avanzaImgProyecto").hide();
		}
		mostrarImagen($(".nombreProyecto").text(),imgSelecionada);		
	});
	
	$(".retrocedeImgProyecto").click(function pasarAnteriorImgProyecto(){		
		imgSelecionada--;
		$(".avanzaImgProyecto").show();
		mostrarImagen($(".nombreProyecto").text(),imgSelecionada);
	});

	var imagenProyecto = document.querySelector(".imgPresentada");
	var inicioDeslizamiento = null;

	imagenProyecto.addEventListener("pointerdown", function(event) {
		if (event.pointerType === "mouse") {
			return;
		}

		inicioDeslizamiento = { x: event.clientX, y: event.clientY };
	});

	imagenProyecto.addEventListener("pointerup", function(event) {
		if (!inicioDeslizamiento) {
			return;
		}

		var desplazamientoX = event.clientX - inicioDeslizamiento.x;
		var desplazamientoY = event.clientY - inicioDeslizamiento.y;
		inicioDeslizamiento = null;

		if (Math.abs(desplazamientoX) < 40 || Math.abs(desplazamientoX) <= Math.abs(desplazamientoY)) {
			return;
		}

		$(desplazamientoX < 0 ? ".posterior" : ".anterior").trigger("click");
	});

	imagenProyecto.addEventListener("pointercancel", function() {
		inicioDeslizamiento = null;
	});
	
	var selectOption = "news";

	$( "area" ).hover( function() { 
							$("#menu").attr("src","imgs/menu/"+$(this).attr("numImg")+".gif");
							$(".proyecto").removeClass("preseleccionado");
							$(".principal").removeClass("preseleccionado");
							$("span[enlace="+$(this).attr("opcion")+"]").addClass("preseleccionado");
							}, 
				   function() { 
				   			$("#menu").attr("src","imgs/menu/todos.gif");
							$(".proyecto").removeClass("preseleccionado");
							$(".principal").removeClass("preseleccionado");
							}
				 );

	$( "area" ).click(function(event) {
		event.preventDefault();
		if ($(this).attr("tipo") == "proyecto") {
			$(".proyecto").removeClass("seleccionado");
			mostrarProyecto($("span[enlace="+$(this).attr("opcion")+"]").attr("enlace"));
		}else {
			$(".principal").removeClass("seleccionado");
			$(".proyecto").removeClass("seleccionado");
			$("span[enlace="+$(this).attr("opcion")+"]").addClass("seleccionado");
			ocultarProyectos();	
			$(".Noticias").hide();
			$(".bio").hide();
			var principalSeleccionado = $(this).attr("opcion");
			if (principalSeleccionado == "proyectos"){
				mostrarProyecto(opcionesProyectos[0]);
				distribuyeProyectos();			
			} else {					
				if (principalSeleccionado == "news"){
					$(".Noticias").show();
				} else {
					$(".bio").show();			
				}
				distribuyePrincipales();		
			}
		}
	});