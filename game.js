function Flip()
{
    var coin = Math.ceil(Math.random() * 3);
    var heads = "heads.jpg";
    var tails = "tails.jpg";
    var Suprise = "suprise.jpg";

    if (coin == 1)
    {
        document.getElementById("coinImage").src = heads;
    }
    else if (coin == 2)
    {
        document.getElementById("coinImage").src = tails;
    }
    else
    {
        document.getElementById("coinImage").src = Suprise;
    }
}