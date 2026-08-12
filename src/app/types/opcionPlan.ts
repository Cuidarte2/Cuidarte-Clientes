export interface OpcionPlan{
    opcionTipoPlan: OpcionTipoPlan;
    edad: Edad;
    horasDeseadas: HorasDeseadas;
    modalidad: Modalidad;
}


export enum OpcionTipoPlan {
     Individual = "Individual",
     Familiar = "Familiar"
}

export enum Edad { 
    Menor65 = "Menor a 65", 
    MayorEIgual65 = "Mayor o igual a 65" 
}

export enum HorasDeseadas { 
    ocho = "8 horas diarias", 
    diesises = "16 horas diarias" 
}

export enum Modalidad { 
    limitado = "30 días (limitado)", 
    Ilimitado = "Sin limite de días" 
}