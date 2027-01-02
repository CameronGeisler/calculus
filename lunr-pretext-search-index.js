var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "sec-intro-to-limits",
  "level": "1",
  "url": "sec-intro-to-limits.html",
  "type": "Section",
  "number": "1.1",
  "title": "Intro to Limits, Numerically and Graphically",
  "body": " Intro to Limits, Numerically and Graphically   It turns out that to find the equation of a tangent line, or the instantaneous velocity of an object, we need to understand the concept of a limit .   Motivational Example for Limits  Consider the function . At , the function isn't defined (because the denominator is 0).  However, when is near 3, consider what the -values are. Graph of . Observe that the -values are near 6. In some sense, if the function were to be defined at , it should be 6. To describe this, we say that the limit of as approaches 3 is 6. Or, in symbols, we write, Graphically,   Line y = f(x) with a hole at the point (3, 6). Arrows from both sides point toward the hole, over a gray strip at x = 3.    There is a hole in the graph at , where there is no -value, but for -values approaching 3, the -values approach 6.   Recall that we can evaluate a function at an -value, by plugging that value into the function, and calculating the result, which gives the -value of the function.  On the other hand, limits are used to describe the -value of a function  near (or around ) the -value, rather than the -value exactly at the -value.  This is especially important for functions that are undefined at that value.    Finding Limits Numerically (Using a Table of Values)  The first and most basic way to find a limit is to plug in values near the value that is approaching, and see what the output values are approaching.   A Limit from a Table of Values  Consider the function . This function isn't defined at , however, we want to know what happens to as approaches 1.  We can use a table of values, and plug in values that are near 1, but not equal to 1. For example, we can use .                                  Observe that the output values get closer and closer to 0.5. Therefore, we can say that the limit of as approaches 1 is 0.5, or,    Another Limit from a Table of Values  Consider, Using a table of values with values approaching 0 from both sides,                                  Observe that the output values approach 4. Therefore, .    You can also find limits numerically with a table of values more easily, if you are able to use a suitable scientific calculator, like my recommended calculator ( Casio fx-991ES PLUS C 2nd edition ), or a graphing calculator, like the TI-84 Plus. There is a TABLE mode, which you can use to create a table of values for a function near . This is often faster than plugging in each value of individually.   When you are approaching a particular value, you aren't always guaranteed that the output values will approach the same number from both sides. If they don't, the limit does not exist.   A Limit That Does Not Exist   Evaluate numerically.    Using a table of values with values approaching 3 from both sides,                                  Observe that,    For values approaching 3 from numbers less than 3, the output values approach .    For values approaching 3 from numbers greater than 3, the output values approach 2.    Then, it is not clear what the limit should be. It turns out that when these two sides approach different values, we say that the limit does not exist , or DNE for short, To communicate what value they approach from each side, we can use the notation, Notice the little minus and plus signs in the limit notation, where,    means the limit as approaches 3 from the left (from numbers less than 3).    means the limit as approaches 3 from the right (from numbers greater than 3).      Intuitively,    Finding Limits from a Graph   Limits from a Graph  Consider the graph of a function below.   Graph of f with a hole and separate dot at x = -3, a hole at x = -1, and a jump at x = 3.    We're going to consider limits as approaches different values,    , because as approaches from both sides, the output values of approach 3. This is true, even though , because a limit doesn't care what the -value is exactly at .    , because as approaches from both sides, the output values of approach . This is true, even though is undefined, because again, a limit doesn't care what happens exactly at .    does not exist, because from the left of , the -values approach 2, whereas from the right, the -values approach . In other words, If the left and right limits are not equal, then the (two-sided) limit does not exist.    , because as approaches 5 from both sides, the -values approach . Here, as well, but again, a limit doesn't care what happens exactly at .      One intuitive way to think about limits is like looking at a function through a window, where there is a vertical strip through the middle that blocks the function's value at .   Curve seen through a small window around x = a. A strip hides the curve at a, and a dashed line marks the height L.    The vertical strip reminds you that for the limit, it doesn't matter what the function's value is at .     Definition of a Limit and One-Sided Limits  In summary,   Limit   The limit of a function as approaches is , or, if, for all -values close to on both sides (but not equal to ), the corresponding values of are very close (and possibly equal) to .    Intuitively, as gets closer and closer to (but is not equal to ), gets closer and closer to (and may or may not equal ).  In other words, can be made arbitrarily close to for all values of close enough to (but not equal to ).   The notation is just shorthand for the limit of as approaches is , so we don't have to write out a full sentence each time.   Limit notation with arrows to each part: the limit, as x approaches a, of f(x), is, L.     We can also consider limits from one side only, which are called one-sided limits .    The right limit of as approaches is , denoted , if for all -values close to from the right (but not equal to ), the corresponding values of are very close (and possibly equal) to .    The left limit of as approaches is , denoted , if for all -values close to from the left (but not equal to ), the corresponding values of are very close (and possibly equal) to .    Intuitively,    means plus a little bit    means minus a little bit    For example,    reads approaches 3 from the left. For example, , , , ,    reads approaches 3 from the right. For example, , , , ,    reads approaches from the left. For example, , , ,    reads approaches from the right. For example, , , ,     Two number lines. On the first, points approach a from the right, labeled x approaches a plus. On the second, points approach a from the left, labeled x approaches a minus.    Then, the regular limit is sometimes more precisely called a two-sided limit , to contrast it with one-sided limits.   These definitions are informal or intuitive, because near , very close , arbitrarily close , etc. have not been precisely defined, but they are good enough to start with.   With these definitions, we can now describe that a limit exists precisely when the left and right limits are equal. Put another way, if the left limit and right limit are different , then the two-sided limit does not exist.    When Calculators Can Be Misleading  While plugging in numbers often helps you get an intuitive idea of what a limit is, it can also be not enough to get the exact value, or even be misleading.   When a Table Is Not Enough  Consider the limit, Using a table of values with values approaching 0 from both sides,                                  Observe that the output values approach a number somewhere between 0.3531 and 0.3540. However, it is not clear what this number is exactly. It turns out that the limit is exactly , which is very difficult to guess from a table. To find the exact value, we need to use algebra, which we will explore in the next section.    When a Table Is Misleading  Consider the limit, Using a table of values with values approaching 0 from both sides,                                  At first, it seems like the output values approach 0. However, if we use values that are even closer to 0,                          Observe that the output values actually approach , not 0. Therefore,     Practice Problems   Reading a Table ( )   Use the table of values to estimate .                                 Function Value and Limit from a Table ( )   Use the table of values to find or estimate each value.                                               One-Sided Limits from a Table ( )   Use the table of values to estimate each limit, or state that it does not exist.                                              Does not exist because the one-sided limits are different     Corners and Holes ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of f on a grid from x = -4 to 4, with a corner, open circles at x = 1 and x = 3, and a dot at (3, -2).                     Undefined                       One-Sided Limits at a Jump ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of g on a grid from x = -4 to 4, with a dot at (-1, 3) and an open circle at (-1, -2).                     Does not exist, because the one-sided limits are different                       A Hole and a Jump ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of f on a grid from x = -4 to 5, with open circles at (-2, 0), (2, -1) and (2, 3), and a dot at (2, 1).         Undefined                                     Does not exist, because the one-sided limits are different           Two Jumps ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of g on a grid from x = -5 to 5, with open circles at (-3, 2) and (1, -2), and dots at (-3, -1) and (1, 3).                     Does not exist, because the one-sided limits are different                               Does not exist, because the one-sided limits are different                 All Types of Points ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of h from x = -6 to 6. Open circles at (-4, -2), (-2, 2), (-2, -1) and (4, -1), and a dot at (-4, 1).                                 Undefined                 For what values of between and 6 does not exist?   Only , because the one-sided limits are different     For what values of between and 6 does exist, but not equal ?   , because but the limit is , and , because is undefined     Filling in a Table ( )   Estimate each limit using a table of values, or state that it does not exist.     .                              4. The values are , , , , , .     .                              3. The values are , , , , , .     .                              6. The values are , , , , , .     Filling in a Table with One-Sided Limits ( )   Estimate each limit using a table of values, or state that it does not exist.                                  . The values are , , , , , .             Does not exist     Making Your Own Table ( )   Use a table of values to estimate the value of the limit, if it exists.                       "
},
{
  "id": "sec-intro-to-limits-2-2",
  "level": "2",
  "url": "sec-intro-to-limits.html#sec-intro-to-limits-2-2",
  "type": "Example",
  "number": "1.1.1",
  "title": "Motivational Example for Limits.",
  "body": " Motivational Example for Limits  Consider the function . At , the function isn't defined (because the denominator is 0).  However, when is near 3, consider what the -values are. Graph of . Observe that the -values are near 6. In some sense, if the function were to be defined at , it should be 6. To describe this, we say that the limit of as approaches 3 is 6. Or, in symbols, we write, Graphically,   Line y = f(x) with a hole at the point (3, 6). Arrows from both sides point toward the hole, over a gray strip at x = 3.    There is a hole in the graph at , where there is no -value, but for -values approaching 3, the -values approach 6.  "
},
{
  "id": "subsec-intro-limits-numerically-3",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-numerically-3",
  "type": "Example",
  "number": "1.1.2",
  "title": "A Limit from a Table of Values.",
  "body": " A Limit from a Table of Values  Consider the function . This function isn't defined at , however, we want to know what happens to as approaches 1.  We can use a table of values, and plug in values that are near 1, but not equal to 1. For example, we can use .                                  Observe that the output values get closer and closer to 0.5. Therefore, we can say that the limit of as approaches 1 is 0.5, or,  "
},
{
  "id": "subsec-intro-limits-numerically-4",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-numerically-4",
  "type": "Example",
  "number": "1.1.3",
  "title": "Another Limit from a Table of Values.",
  "body": " Another Limit from a Table of Values  Consider, Using a table of values with values approaching 0 from both sides,                                  Observe that the output values approach 4. Therefore, .  "
},
{
  "id": "subsec-intro-limits-numerically-5",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-numerically-5",
  "type": "Remark",
  "number": "1.1.4",
  "title": "",
  "body": " You can also find limits numerically with a table of values more easily, if you are able to use a suitable scientific calculator, like my recommended calculator ( Casio fx-991ES PLUS C 2nd edition ), or a graphing calculator, like the TI-84 Plus. There is a TABLE mode, which you can use to create a table of values for a function near . This is often faster than plugging in each value of individually.  "
},
{
  "id": "subsec-intro-limits-numerically-7",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-numerically-7",
  "type": "Example",
  "number": "1.1.5",
  "title": "A Limit That Does Not Exist.",
  "body": " A Limit That Does Not Exist   Evaluate numerically.    Using a table of values with values approaching 3 from both sides,                                  Observe that,    For values approaching 3 from numbers less than 3, the output values approach .    For values approaching 3 from numbers greater than 3, the output values approach 2.    Then, it is not clear what the limit should be. It turns out that when these two sides approach different values, we say that the limit does not exist , or DNE for short, To communicate what value they approach from each side, we can use the notation, Notice the little minus and plus signs in the limit notation, where,    means the limit as approaches 3 from the left (from numbers less than 3).    means the limit as approaches 3 from the right (from numbers greater than 3).     "
},
{
  "id": "subsec-intro-limits-from-a-graph-2",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-from-a-graph-2",
  "type": "Example",
  "number": "1.1.6",
  "title": "Limits from a Graph.",
  "body": " Limits from a Graph  Consider the graph of a function below.   Graph of f with a hole and separate dot at x = -3, a hole at x = -1, and a jump at x = 3.    We're going to consider limits as approaches different values,    , because as approaches from both sides, the output values of approach 3. This is true, even though , because a limit doesn't care what the -value is exactly at .    , because as approaches from both sides, the output values of approach . This is true, even though is undefined, because again, a limit doesn't care what happens exactly at .    does not exist, because from the left of , the -values approach 2, whereas from the right, the -values approach . In other words, If the left and right limits are not equal, then the (two-sided) limit does not exist.    , because as approaches 5 from both sides, the -values approach . Here, as well, but again, a limit doesn't care what happens exactly at .    "
},
{
  "id": "subsec-intro-limits-from-a-graph-3",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-from-a-graph-3",
  "type": "Remark",
  "number": "1.1.7",
  "title": "",
  "body": " One intuitive way to think about limits is like looking at a function through a window, where there is a vertical strip through the middle that blocks the function's value at .   Curve seen through a small window around x = a. A strip hides the curve at a, and a dashed line marks the height L.    The vertical strip reminds you that for the limit, it doesn't matter what the function's value is at .  "
},
{
  "id": "def-limit",
  "level": "2",
  "url": "sec-intro-to-limits.html#def-limit",
  "type": "Definition",
  "number": "1.1.8",
  "title": "Limit.",
  "body": " Limit   The limit of a function as approaches is , or, if, for all -values close to on both sides (but not equal to ), the corresponding values of are very close (and possibly equal) to .   "
},
{
  "id": "subsec-intro-limits-definition-6",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-definition-6",
  "type": "Remark",
  "number": "1.1.9",
  "title": "",
  "body": " The notation is just shorthand for the limit of as approaches is , so we don't have to write out a full sentence each time.   Limit notation with arrows to each part: the limit, as x approaches a, of f(x), is, L.    "
},
{
  "id": "subsec-intro-limits-definition-7",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-definition-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "one-sided limits "
},
{
  "id": "subsec-intro-limits-definition-8-1-1",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-definition-8-1-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "right limit "
},
{
  "id": "subsec-intro-limits-definition-8-2-1",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-definition-8-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "left limit "
},
{
  "id": "subsec-intro-limits-definition-14",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-definition-14",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "two-sided limit "
},
{
  "id": "subsec-intro-limits-definition-15",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-definition-15",
  "type": "Remark",
  "number": "1.1.10",
  "title": "",
  "body": " These definitions are informal or intuitive, because near , very close , arbitrarily close , etc. have not been precisely defined, but they are good enough to start with.  "
},
{
  "id": "subsec-intro-limits-misleading-calculators-3",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-misleading-calculators-3",
  "type": "Example",
  "number": "1.1.11",
  "title": "When a Table Is Not Enough.",
  "body": " When a Table Is Not Enough  Consider the limit, Using a table of values with values approaching 0 from both sides,                                  Observe that the output values approach a number somewhere between 0.3531 and 0.3540. However, it is not clear what this number is exactly. It turns out that the limit is exactly , which is very difficult to guess from a table. To find the exact value, we need to use algebra, which we will explore in the next section.  "
},
{
  "id": "subsec-intro-limits-misleading-calculators-4",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-misleading-calculators-4",
  "type": "Example",
  "number": "1.1.12",
  "title": "When a Table Is Misleading.",
  "body": " When a Table Is Misleading  Consider the limit, Using a table of values with values approaching 0 from both sides,                                  At first, it seems like the output values approach 0. However, if we use values that are even closer to 0,                          Observe that the output values actually approach , not 0. Therefore,  "
},
{
  "id": "subsec-intro-limits-practice-2",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-2",
  "type": "Checkpoint",
  "number": "1.1.13",
  "title": "Reading a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Reading a Table ( )   Use the table of values to estimate .                               "
},
{
  "id": "subsec-intro-limits-practice-3",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-3",
  "type": "Checkpoint",
  "number": "1.1.14",
  "title": "Function Value and Limit from a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Function Value and Limit from a Table ( )   Use the table of values to find or estimate each value.                                             "
},
{
  "id": "subsec-intro-limits-practice-4",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-4",
  "type": "Checkpoint",
  "number": "1.1.15",
  "title": "One-Sided Limits from a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " One-Sided Limits from a Table ( )   Use the table of values to estimate each limit, or state that it does not exist.                                              Does not exist because the one-sided limits are different   "
},
{
  "id": "subsec-intro-limits-practice-5",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-5",
  "type": "Checkpoint",
  "number": "1.1.16",
  "title": "Corners and Holes (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Corners and Holes ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of f on a grid from x = -4 to 4, with a corner, open circles at x = 1 and x = 3, and a dot at (3, -2).                     Undefined                     "
},
{
  "id": "subsec-intro-limits-practice-6",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-6",
  "type": "Checkpoint",
  "number": "1.1.17",
  "title": "One-Sided Limits at a Jump (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " One-Sided Limits at a Jump ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of g on a grid from x = -4 to 4, with a dot at (-1, 3) and an open circle at (-1, -2).                     Does not exist, because the one-sided limits are different                     "
},
{
  "id": "subsec-intro-limits-practice-7",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-7",
  "type": "Checkpoint",
  "number": "1.1.18",
  "title": "A Hole and a Jump (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " A Hole and a Jump ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of f on a grid from x = -4 to 5, with open circles at (-2, 0), (2, -1) and (2, 3), and a dot at (2, 1).         Undefined                                     Does not exist, because the one-sided limits are different         "
},
{
  "id": "subsec-intro-limits-practice-8",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-8",
  "type": "Checkpoint",
  "number": "1.1.19",
  "title": "Two Jumps (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Two Jumps ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of g on a grid from x = -5 to 5, with open circles at (-3, 2) and (1, -2), and dots at (-3, -1) and (1, 3).                     Does not exist, because the one-sided limits are different                               Does not exist, because the one-sided limits are different               "
},
{
  "id": "subsec-intro-limits-practice-9",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-9",
  "type": "Checkpoint",
  "number": "1.1.20",
  "title": "All Types of Points (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " All Types of Points ( )   Use the graph of in the figure to find the following values, or state that they do not exist.   Graph of h from x = -6 to 6. Open circles at (-4, -2), (-2, 2), (-2, -1) and (4, -1), and a dot at (-4, 1).                                 Undefined                 For what values of between and 6 does not exist?   Only , because the one-sided limits are different     For what values of between and 6 does exist, but not equal ?   , because but the limit is , and , because is undefined   "
},
{
  "id": "subsec-intro-limits-practice-10",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-10",
  "type": "Checkpoint",
  "number": "1.1.21",
  "title": "Filling in a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Filling in a Table ( )   Estimate each limit using a table of values, or state that it does not exist.     .                              4. The values are , , , , , .     .                              3. The values are , , , , , .     .                              6. The values are , , , , , .   "
},
{
  "id": "subsec-intro-limits-practice-11",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-11",
  "type": "Checkpoint",
  "number": "1.1.22",
  "title": "Filling in a Table with One-Sided Limits (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Filling in a Table with One-Sided Limits ( )   Estimate each limit using a table of values, or state that it does not exist.                                  . The values are , , , , , .             Does not exist   "
},
{
  "id": "subsec-intro-limits-practice-12",
  "level": "2",
  "url": "sec-intro-to-limits.html#subsec-intro-limits-practice-12",
  "type": "Exercise Group",
  "number": "1.1.23",
  "title": "Making Your Own Table (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Making Your Own Table ( )   Use a table of values to estimate the value of the limit, if it exists.                     "
},
{
  "id": "sec-calculating-limits",
  "level": "1",
  "url": "sec-calculating-limits.html",
  "type": "Section",
  "number": "1.2",
  "title": "Finding Limits Algebraically",
  "body": " Finding Limits Algebraically   We can evaluate limits using algebraic techniques, which is more systematic than using a table of values.    Simple Limits (Direct Substitution)   Direct Substitution with a Linear Function  Consider, We know that the function is a line, and it is never undefined, in particular not at , because . Then, we expect that as approaches 3, gets closer to 7. Then, In other words, we can just plug in to get the limit value.   In general, for a linear function, you can just plug in the limit point that you're approaching.   Direct Substitution with a Quadratic Function  Consider We know that this function is a parabola. In a similar way, as approaches 2, the -value will approach the function's -value at , which we can get by just plugging in ,   In general, if you can plug in the value of the limit, and get a number (as opposed to something where you divide by 0), then that will be the limit value. This works almost always. These functions are nice in that there are no holes, asymptotes, jumps, or anything strange that would make the limits be more challenging to find.   Direct Substitution with a Rational Function  Consider . Again, let's see if we can plug in , This means the limit is just 2,   In general, the limit of a polynomial function can be found by just substituting the value that is approaching.    If is a polynomial function, then .    Also, for a rational function, the same rule applies, as long as you don't divide by 0 when you plug it in.    If is a rational function, then , as long as is in the domain of .     Direct Substitution   Evaluate each limit.                                    Limits in Indeterminate Form  Most limits will not be this simple. Instead, when you plug in the limit point, you will get an expression of the form , where the denominator is 0 (dividing by 0, which makes it undefined), and the numerator is also 0.    Factoring and Canceling   Factoring to Evaluate a Limit  Consider the limit, The function is undefined at , because plugging in leads to dividing by 0. However, it turns out that we can algebraically manipulate it, by factoring the numerator, Then, cancelling the common factor of , Then, since there is no denominator anymore, it turns out we can just plug in to get the answer. In total, This works because the simplified version is equal to the original expression, They are the same everywhere, except for (because then the left-hand side gives an error for dividing by 0, but the right-hand side gives ). Therefore, if you want to know what is doing near , you can instead just consider the simplified expression .  This is because a limit only cares about values of  near  , and doesn't care about what happens exactly at . Thus, in terms of limits, the expressions are equal.     To review factoring quadratics, see Factoring Quadratics Summary .    To review more advanced factoring techniques (like difference of cubes, and sum of cubes), see Advanced Polynomial Factoring .     Factoring and Canceling   Evaluate each limit.                                               More Advanced Factoring   Evaluate each limit, using more advanced factoring techniques.             Sum of cubes             Limits by Rationalizing (Removing Roots)   Rationalizing the Numerator  Consider the limit, If we try to plug in , we get , which is undefined. To simplify this expression, it turns out that we need to rationalize the numerator. To do this, multiply by the conjugate of the numerator, which is , in both the numerator and denominator, In the numerator, multiplying together the conjugates gives a difference of squares, which cancels out the square root, Now, we can plug in , Therefore, the limit is .   In general, rationalize by multiplying by the conjugate (the same expression, except the sign is flipped in the middle). This gets rid of the square root, because of the difference of squares pattern,   Rationalizing   Evaluate each limit.                                    Limits with Absolute Values (and Step Functions)   Absolute Value Limit at Zero  Consider the limit, Graphically, the function looks like: Graph of . Notice that the function jumps at , from a -value of to 1. This type of function is called a step function . As approaches 0 from the right, the function approaches 1, while as approaches 0 from the left, the function approaches -1. Therefore, the two-sided limit does not exist.  Algebraically, if you try to plug in , you get , which is indeterminate. To evaluate this limit, we need to consider the left-hand and right-hand limits separately, because the absolute value function behaves differently on each side of 0.  Recall that the absolute value function is defined as,    From the right, as , (because is positive), so,    From the left, as , (because is negative), so,    Since these one-sided limits are not equal, the limit does not exist.    The function is called the sign function , because it outputs a positive if your is positive, and a negative if your is negative, basically just giving the sign of your input. It can be written using piecewise notation as,    Absolute Value Limit at a Nonzero Point  Consider the limit, This is similar to the previous example, except the jump is at instead of . Graphically, the function looks like: Graph of .  Algebraically, For the left limit, Since these one-sided limits are not equal, the two-sided limit does not exist.    Absolute Value Limits   Find each limit, if it exists.       DNE            One-Sided Limits (Piecewise Functions)  Most of the functions we've considered so far have been given by a single formula. However, many functions are defined by multiple formulas, where the formula that applies depends on the value of . You may know that this is called a piecewise function . For example, a function might be defined by one formula for , and a different formula for . In this case, we need to consider the left-hand and right-hand limits separately, because the function behaves differently on each side of .  This can also be done graphically, by sketching the function.   Two Pieces  Let, Find , if it exists.     A Square Root Piece  Let . Find , if it exists.     Three Pieces  Let, Find and , if they exist.  , and does not exist.    A Constant and a Line  Let, Find , , and , if they exist.  , 1, and does not exist.    A Parabola and a Line  Let, Find , , and , if they exist.  1, 1, and 1.    Two Lines and a Point  Let, Find , , and , if they exist.  1, , and does not exist.    Three Pieces, One-Sided Limits  Let, Find , , , and , if they exist.  , , 1, and 1.    Another Three Pieces  Let, Find and , if they exist.  Does not exist, and 1.    A One-Sided Limit with a Root  Evaluate .  It is a right-hand limit, because the expression is not defined for to the left of , i.e. it's undefined for .      Limits with Simplifying Complex Fractions  For more about simplifying complex fractions, see my notes.   Complex Fractions   Find each limit.                        Summary  In summary, to find a limit algebraically, first try plugging the value in.  If you get a number , that is the answer (probably).  If you get , try some algebraic technique, until you can plug the value in and just get a number .    A limit of the form is called an indeterminate form , because you can't figure out what the value is at first without analyzing the function further.    Practice Problems   Mixed Practice ( )   Evaluate each limit, if it exists.       Factoring        Direct substitution        Rationalizing        Factoring        Direct substitution        Factoring        Direct substitution        Factoring        Complex fractions        Factoring        Rationalizing        Direct substitution        Factoring        Factoring        Complex fractions      Mixed Practice ( )   Evaluate each limit, if it exists.       Factoring        Rationalizing        Factoring        Direct substitution        Factoring        Rationalizing        Factoring        Rationalizing        Complex fractions        Factoring        Direct substitution        Rationalizing        Factoring        Absolute value  DNE       Rationalizing        Factoring        Factoring      Mixed Practice ( )   Evaluate each limit, if it exists.       Rationalizing        Factoring        Factoring, absolute value  DNE       Factoring (difference of cubes, difference of squares)        Rationalizing, factoring        Complex fractions, factoring        Factoring        Rationalizing, factoring        Rationalizing        Rationalizing, factoring        Rationalizing, factoring        Complex fractions, factoring        Rationalizing, factoring        Factoring      "
},
{
  "id": "ex-direct-sub-linear",
  "level": "2",
  "url": "sec-calculating-limits.html#ex-direct-sub-linear",
  "type": "Example",
  "number": "1.2.1",
  "title": "Direct Substitution with a Linear Function.",
  "body": " Direct Substitution with a Linear Function  Consider, We know that the function is a line, and it is never undefined, in particular not at , because . Then, we expect that as approaches 3, gets closer to 7. Then, In other words, we can just plug in to get the limit value.  "
},
{
  "id": "ex-direct-sub-quadratic",
  "level": "2",
  "url": "sec-calculating-limits.html#ex-direct-sub-quadratic",
  "type": "Example",
  "number": "1.2.2",
  "title": "Direct Substitution with a Quadratic Function.",
  "body": " Direct Substitution with a Quadratic Function  Consider We know that this function is a parabola. In a similar way, as approaches 2, the -value will approach the function's -value at , which we can get by just plugging in ,  "
},
{
  "id": "ex-direct-sub-rational",
  "level": "2",
  "url": "sec-calculating-limits.html#ex-direct-sub-rational",
  "type": "Example",
  "number": "1.2.3",
  "title": "Direct Substitution with a Rational Function.",
  "body": " Direct Substitution with a Rational Function  Consider . Again, let's see if we can plug in , This means the limit is just 2,  "
},
{
  "id": "thm-polynomial-limit",
  "level": "2",
  "url": "sec-calculating-limits.html#thm-polynomial-limit",
  "type": "Theorem",
  "number": "1.2.4",
  "title": "",
  "body": "  If is a polynomial function, then .   "
},
{
  "id": "thm-rational-limit",
  "level": "2",
  "url": "sec-calculating-limits.html#thm-rational-limit",
  "type": "Theorem",
  "number": "1.2.5",
  "title": "",
  "body": "  If is a rational function, then , as long as is in the domain of .   "
},
{
  "id": "proj-direct-sub",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-direct-sub",
  "type": "Exercise Group",
  "number": "1.2.6",
  "title": "Direct Substitution.",
  "body": " Direct Substitution   Evaluate each limit.                                 "
},
{
  "id": "ex-factoring-intro",
  "level": "2",
  "url": "sec-calculating-limits.html#ex-factoring-intro",
  "type": "Example",
  "number": "1.2.7",
  "title": "Factoring to Evaluate a Limit.",
  "body": " Factoring to Evaluate a Limit  Consider the limit, The function is undefined at , because plugging in leads to dividing by 0. However, it turns out that we can algebraically manipulate it, by factoring the numerator, Then, cancelling the common factor of , Then, since there is no denominator anymore, it turns out we can just plug in to get the answer. In total, This works because the simplified version is equal to the original expression, They are the same everywhere, except for (because then the left-hand side gives an error for dividing by 0, but the right-hand side gives ). Therefore, if you want to know what is doing near , you can instead just consider the simplified expression .  This is because a limit only cares about values of  near  , and doesn't care about what happens exactly at . Thus, in terms of limits, the expressions are equal.  "
},
{
  "id": "proj-factoring-1",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-factoring-1",
  "type": "Exercise Group",
  "number": "1.2.8",
  "title": "Factoring and Canceling.",
  "body": " Factoring and Canceling   Evaluate each limit.                                             "
},
{
  "id": "proj-factoring-2",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-factoring-2",
  "type": "Exercise Group",
  "number": "1.2.9",
  "title": "More Advanced Factoring.",
  "body": " More Advanced Factoring   Evaluate each limit, using more advanced factoring techniques.             Sum of cubes          "
},
{
  "id": "ex-rationalizing-intro",
  "level": "2",
  "url": "sec-calculating-limits.html#ex-rationalizing-intro",
  "type": "Example",
  "number": "1.2.10",
  "title": "Rationalizing the Numerator.",
  "body": " Rationalizing the Numerator  Consider the limit, If we try to plug in , we get , which is undefined. To simplify this expression, it turns out that we need to rationalize the numerator. To do this, multiply by the conjugate of the numerator, which is , in both the numerator and denominator, In the numerator, multiplying together the conjugates gives a difference of squares, which cancels out the square root, Now, we can plug in , Therefore, the limit is .  "
},
{
  "id": "proj-rationalizing-1",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-rationalizing-1",
  "type": "Exercise Group",
  "number": "1.2.11",
  "title": "Rationalizing.",
  "body": " Rationalizing   Evaluate each limit.                                 "
},
{
  "id": "ex-abs-value-intro-1",
  "level": "2",
  "url": "sec-calculating-limits.html#ex-abs-value-intro-1",
  "type": "Example",
  "number": "1.2.12",
  "title": "Absolute Value Limit at Zero.",
  "body": " Absolute Value Limit at Zero  Consider the limit, Graphically, the function looks like: Graph of . Notice that the function jumps at , from a -value of to 1. This type of function is called a step function . As approaches 0 from the right, the function approaches 1, while as approaches 0 from the left, the function approaches -1. Therefore, the two-sided limit does not exist.  Algebraically, if you try to plug in , you get , which is indeterminate. To evaluate this limit, we need to consider the left-hand and right-hand limits separately, because the absolute value function behaves differently on each side of 0.  Recall that the absolute value function is defined as,    From the right, as , (because is positive), so,    From the left, as , (because is negative), so,    Since these one-sided limits are not equal, the limit does not exist.  "
},
{
  "id": "subsec-absolute-value-limits-3",
  "level": "2",
  "url": "sec-calculating-limits.html#subsec-absolute-value-limits-3",
  "type": "Remark",
  "number": "1.2.13",
  "title": "",
  "body": " The function is called the sign function , because it outputs a positive if your is positive, and a negative if your is negative, basically just giving the sign of your input. It can be written using piecewise notation as,  "
},
{
  "id": "ex-abs-value-intro-2",
  "level": "2",
  "url": "sec-calculating-limits.html#ex-abs-value-intro-2",
  "type": "Example",
  "number": "1.2.14",
  "title": "Absolute Value Limit at a Nonzero Point.",
  "body": " Absolute Value Limit at a Nonzero Point  Consider the limit, This is similar to the previous example, except the jump is at instead of . Graphically, the function looks like: Graph of .  Algebraically, For the left limit, Since these one-sided limits are not equal, the two-sided limit does not exist.  "
},
{
  "id": "proj-abs-value",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-abs-value",
  "type": "Exercise Group",
  "number": "1.2.15",
  "title": "Absolute Value Limits.",
  "body": " Absolute Value Limits   Find each limit, if it exists.       DNE         "
},
{
  "id": "exer-piecewise-two-pieces",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-piecewise-two-pieces",
  "type": "Checkpoint",
  "number": "1.2.16",
  "title": "Two Pieces.",
  "body": " Two Pieces  Let, Find , if it exists.   "
},
{
  "id": "exer-piecewise-root-piece",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-piecewise-root-piece",
  "type": "Checkpoint",
  "number": "1.2.17",
  "title": "A Square Root Piece.",
  "body": " A Square Root Piece  Let . Find , if it exists.   "
},
{
  "id": "exer-piecewise-three-pieces",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-piecewise-three-pieces",
  "type": "Checkpoint",
  "number": "1.2.18",
  "title": "Three Pieces.",
  "body": " Three Pieces  Let, Find and , if they exist.  , and does not exist.  "
},
{
  "id": "exer-piecewise-jump",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-piecewise-jump",
  "type": "Checkpoint",
  "number": "1.2.19",
  "title": "A Constant and a Line.",
  "body": " A Constant and a Line  Let, Find , , and , if they exist.  , 1, and does not exist.  "
},
{
  "id": "exer-piecewise-meet",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-piecewise-meet",
  "type": "Checkpoint",
  "number": "1.2.20",
  "title": "A Parabola and a Line.",
  "body": " A Parabola and a Line  Let, Find , , and , if they exist.  1, 1, and 1.  "
},
{
  "id": "exer-piecewise-single-point",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-piecewise-single-point",
  "type": "Checkpoint",
  "number": "1.2.21",
  "title": "Two Lines and a Point.",
  "body": " Two Lines and a Point  Let, Find , , and , if they exist.  1, , and does not exist.  "
},
{
  "id": "exer-piecewise-three-meet",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-piecewise-three-meet",
  "type": "Checkpoint",
  "number": "1.2.22",
  "title": "Three Pieces, One-Sided Limits.",
  "body": " Three Pieces, One-Sided Limits  Let, Find , , , and , if they exist.  , , 1, and 1.  "
},
{
  "id": "exer-piecewise-three-one-jump",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-piecewise-three-one-jump",
  "type": "Checkpoint",
  "number": "1.2.23",
  "title": "Another Three Pieces.",
  "body": " Another Three Pieces  Let, Find and , if they exist.  Does not exist, and 1.  "
},
{
  "id": "exer-one-sided-root",
  "level": "2",
  "url": "sec-calculating-limits.html#exer-one-sided-root",
  "type": "Checkpoint",
  "number": "1.2.24",
  "title": "A One-Sided Limit with a Root.",
  "body": " A One-Sided Limit with a Root  Evaluate .  It is a right-hand limit, because the expression is not defined for to the left of , i.e. it's undefined for .   "
},
{
  "id": "proj-complex-fractions",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-complex-fractions",
  "type": "Exercise Group",
  "number": "1.2.25",
  "title": "Complex Fractions.",
  "body": " Complex Fractions   Find each limit.                     "
},
{
  "id": "subsec-calculating-limits-summary-3",
  "level": "2",
  "url": "sec-calculating-limits.html#subsec-calculating-limits-summary-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "indeterminate form "
},
{
  "id": "proj-limits-practice-1",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-limits-practice-1",
  "type": "Exercise Group",
  "number": "1.2.26",
  "title": "Mixed Practice (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Mixed Practice ( )   Evaluate each limit, if it exists.       Factoring        Direct substitution        Rationalizing        Factoring        Direct substitution        Factoring        Direct substitution        Factoring        Complex fractions        Factoring        Rationalizing        Direct substitution        Factoring        Factoring        Complex fractions    "
},
{
  "id": "proj-limits-practice-2",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-limits-practice-2",
  "type": "Exercise Group",
  "number": "1.2.27",
  "title": "Mixed Practice (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Mixed Practice ( )   Evaluate each limit, if it exists.       Factoring        Rationalizing        Factoring        Direct substitution        Factoring        Rationalizing        Factoring        Rationalizing        Complex fractions        Factoring        Direct substitution        Rationalizing        Factoring        Absolute value  DNE       Rationalizing        Factoring        Factoring    "
},
{
  "id": "proj-limits-practice-3",
  "level": "2",
  "url": "sec-calculating-limits.html#proj-limits-practice-3",
  "type": "Exercise Group",
  "number": "1.2.28",
  "title": "Mixed Practice (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Mixed Practice ( )   Evaluate each limit, if it exists.       Rationalizing        Factoring        Factoring, absolute value  DNE       Factoring (difference of cubes, difference of squares)        Rationalizing, factoring        Complex fractions, factoring        Factoring        Rationalizing, factoring        Rationalizing        Rationalizing, factoring        Rationalizing, factoring        Complex fractions, factoring        Rationalizing, factoring        Factoring    "
},
{
  "id": "sec-infinite-limits",
  "level": "1",
  "url": "sec-infinite-limits.html",
  "type": "Section",
  "number": "1.3",
  "title": "Infinite Limits and Vertical Asymptotes",
  "body": " Infinite Limits and Vertical Asymptotes   Limits can also be equal to infinity.   Motivational Example for Infinite Limits  Consider the limit, Substituting gives which is undefined, but it's also not , like we have seen in many previous examples. Consider the graph of this function: Graph of .  Observe that at , the function doesn't really approach anything. More precisely,    As you approach from the right , the function's values go up and up .    As you approach from the left , the function's values go down and down .    You may recall from precalculus that this is called a vertical asymptote . Another way of analyzing this is with a table of values,                                  Recall that means approaching 3 from the right, and means approaching 3 from the left. Then, we can say,    As , we say that the values increase without bound , which means they grow larger than any number.    In a similar way, as , we say that values decrease without bound , which means they grow smaller (more negative) than any number.    To describe this with limits and symbols, we use infinity ( ) and negative infinity ( ), and say that, Also, the one-sided limits approach different things, so the two-sided limit does not exist (DNE). In other words,    Reciprocal Function and Its Limits  Consider the function . You may recall from precalculus the graph of this function: Graph of , and that it is called the reciprocal function .                                                      This function is undefined at , and if you plug in , you get , which is undefined, and in particular, similar to the previous example, it is not .    As , the values increase without bound.    As , the values decrease without bound.    In other words,   Graph of y = 1\/x. Points close to x = 0 go up without bound on the right and down without bound on the left.    The one-sided limits are not equal, so therefore, the two-sided limit does not exist (DNE), or, .    Infinite Limits for  Consider the function and its graph: Graph of . Again, this function is undefined at , and plugging in gives . However, as and as , the values both increase without bound. Consider a table of values,                                      In other words,   Graph of y = 1\/x^2. Points close to x = 0 go up without bound on both sides.    On both sides of , the values increase without bound. The one-sided limits are equal (and both ), so we can say that the two-sided limit exists, and is also equal to , Again, is a vertical asymptote of the function.   In summary,   Limits of and        Infinite Limits   Infinite Limits      approaches infinity as approaches , or, if increases without bound as approaches (but is not equal to ).     approaches negative infinity as approaches , or, if decreases without bound as approaches (but is not equal to ).      Intuitively, increases without bound means that no matter what very big value you choose, the function's -values will eventually be bigger than that number, as you get closer to .  Put another way, it means that the values of can be made arbitrarily large (as large as we want) by taking close enough to .  Similarly, for , it means that can be made arbitrarily large negative, by taking close enough to .   Collectively, both of these can be called an infinite limit .    Sometimes, textbooks write as to emphasize that it is positive infinity. However, both and mean the same thing.     A curve that goes up on both sides of the dashed vertical line x = a.     A curve that goes down on both sides of the dashed vertical line x = a.     For one-sided limits, there are similar definitions for infinite limits.     A curve that goes up along the left side of the dashed vertical line x = a.     A curve that goes up along the right side of the dashed vertical line x = a.       A curve that goes down along the left side of the dashed vertical line x = a.     A curve that goes down along the right side of the dashed vertical line x = a.      You may recall from precalculus that some functions had asymptotes , which are, roughly speaking, lines which the function approaches closely, and that there are both vertical asymptotes and horizontal asymptotes. Also, vertical asymptotes usually occur at -values where the denominator is 0, and the function is undefined.  We can define vertical asymptotes using infinite limits. In particular, a vertical asymptote is when at least one of the one-sided limits is or .   Vertical Asymptote   A vertical line is a vertical asymptote of a function if approaches infinity or negative infinity as approaches from the left or right. In other words, if at least one of the following is true:    In each of these situations, the graph of approaches the vertical line .   Technically, when we write that a limit equals  or , we are not saying that the limit exists, because a limit only exists if it approaches a real number, and or is not a real number. Put another way, in the traditional limit concept, the -values get closer and closer to , but here, the -values are not getting closer and closer to something called infinity .  However, this notation is still useful to describe how the function behaves near that value. Instead, we are saying that the limit does not exist, but also specifying how particularly it doesn't exist, which is because it approaches arbitrarily large positive or large negative values.    Using the Signs of the Numerator and Denominator  Consider the limit, Substituting gives , which is undefined, but again, it's not . So, consider the one-sided limits, by plugging in numbers close to ,    From the right , say , then, Without a calculator, we can think of it as, Because, when you divide by a small number, you get a big number. And when you divide a negative number by a positive number, you get a negative number.    Similarly, from the left , say , then, Because again, dividing a number by a small number gives a big number, and dividing 2 negative numbers gives a positive.    To describe this in symbols, we can use the symbols and to represent a small positive and small negative number. Roughly, Then, for this example, The one-sided limits are not equal, so the two-sided limit does not exist (DNE).   In summary,   Using the Symbols and  Substituting gives . Again, the denominator is 0, but the numerator is not 0. Using symbols, So, the two-sided limit does not exist (DNE).    A Squared Denominator  Substituting gives . This time, the denominator is squared, so it is positive on both sides of . In other words, it is on both sides, The one-sided limits are equal, so,   In summary, notice the pattern,    If the denominator is just a regular denominator, like , then it has opposite signs on each side. One side is and the other side is , so one side goes to and the other side goes to .    If the denominator is a square, like , then it is positive on both sides, because squares are always positive. Both sides are , so both sides go to , or both sides go to , depending on the sign of the numerator.     Function with a Hole and Vertical Asymptote  Consider the function, Vertical asymptotes usually occur where the denominator is 0, so first, factor the numerator and denominator, The denominator is 0 at and , so consider the limit at each one. At , substituting gives . So, cancel the common factor of , This limit is just a number, not or . So, there is no vertical asymptote at . Instead, there is a hole at .  At , substituting into the simplified function gives , which is not . Using symbols, So, the only vertical asymptote is . In other words, the denominator being 0 doesn't always mean that there is a vertical asymptote. It could also be a hole.   Graph with a dashed vertical asymptote at x = -1 and a hole at (1, -1\/2).      Finding Vertical Asymptotes  Find the vertical asymptotes of the function, and the limits on each side, First, factor the denominator, The denominator is 0 at and . Notice that by itself is a factor, so is one of the values. The numerator is not 0 at either of these, so both are vertical asymptotes.  At , the factor is a regular factor, so it is on the right and on the left. The numerator approaches 1, and the other factor just approaches 4. So, So, the two-sided limit at does not exist (DNE).  At , the factor is a square, so it is on both sides. The numerator approaches 3, and the other factor just approaches 2. So, The one-sided limits are equal, so,   Graph with vertical asymptotes x = 0, going opposite ways on each side, and x = 2, going up on both sides.       Summary of Infinite Limits and Vertical Asymptotes  In summary, when evaluating a limit, if you get an expression of the form , where (so it's not ), the limits on each side will pretty much always either be or (there is a vertical asymptote).    On each side, the denominator is either or , so each one-sided limit is either or .    To determine which one, look at the signs of the numerator and denominator. If the fraction is positive, then the limit is , and if it's negative, then the limit is .    If the one-sided limits are equal, then the two-sided limit is the same thing. Otherwise, it does not exist (DNE).     The rule of leading to \/ is true for all functions you're going to see, but isn't technically true always. One exception is if the denominator oscillates infinitely between positive and negative values, while also getting bigger. For example, , where for , both one-sided limits do not exist. Graph of . For example, approaching from the right, the function switches from a large positive to a large negative back and forth infinitely, so it doesn't approach nor .     Examples   Infinite Limits from a Graph ( )   Use the graph of to find each value.   Graph of f on a grid from x = -1 to 7, in three pieces, with dashed vertical lines at x = 2 and x = 4.                     DNE           Find the vertical asymptotes.   and     Four Vertical Asymptotes ( )   Use the graph of to find each value.   Graph of f on a grid from x = -8 to 8, in five pieces, with four dashed vertical lines.                                       DNE     Find the vertical asymptotes.   , , , and     Infinite Limits from a Table ( )   Use the table of values of to find each limit.                       undefined                                 DNE     Another Infinite Limit from a Table ( )   Use the table of values of to find each limit.                       undefined                                     Filling in a Table ( )   Fill in the table, and use it to find .                                          Evaluating Infinite Limits ( )   Evaluate each limit.                               DNE                                                                                                                                   Left, Right, and Two-Sided Limits ( )   For each function, find the limit from the left, the limit from the right, and the two-sided limit.     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     Infinity or Negative Infinity ( )   Determine whether approaches or , from the left and from the right.     , as .   (left), (right)     , as .   (left), (right)     , as .   (both sides)     , as .   (both sides)     , as .   (left), (right)     , as .   (both sides)     , as .   (left), (right)     , as .   (left), (right)     , as .   (left), (right)     , as .   (left), (right)     Vertical Asymptotes ( )   Find the vertical asymptotes of each function, if any, and the limits on each side.       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (left), (right)       : (both sides)       : (left), (right)       : (left), (right)     Holes, Jumps, and an Asymptote ( )   Use the graph of to find each value.   Graph of f from x = -4 to 6. Open circles at (-3, 2), (-1, 1), (1, 1), (3, -1). Dots at (-3, 0), (-1, -1), (3, 2).                                       Undefined       DNE                       A Jump and Two Asymptotes ( )   Use the graph of to find each value.   Graph of f from x = -4 to 6. Open circles at (-2, -1), (-2, 1) and (0, 2), and a dot at (3, 1).         DNE       Undefined                                         Find the vertical asymptotes.   and     Evaluating Infinite Limits ( )   Evaluate each limit.                                                                       Factoring the Denominator ( )   Evaluate each limit, by factoring the denominator first.       DNE                                                                         DNE           Left, Right, and Two-Sided Limits ( )   For each function, find the limit from the left, the limit from the right, and the two-sided limit.     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     Vertical Asymptotes ( )   Find the vertical asymptotes of each function, if any, and the limits on each side.       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (both sides)       : (both sides)       : (both sides)     Evaluating Infinite Limits ( )   Evaluate each limit.                                                                         DNE     One Function, Several Limits ( )   Evaluate each limit, for each of the given values.     , as , , , .   , , ,     , as , , , .   , , ,     , as , , , .   , , ,     , as , , , .   , , 0,     , as , .   ,     , as , .   ,     , as , , , .   , , 0,     , as , , , .   , , ,     , as , .   ,     , as , .   ,     , as , .   ,     , as , .   ,     , as , , , .   , , ,     , as , , , .   , , ,     , as , , , .   , , ,     A Piecewise Function ( )   Consider the function, Find each value.                   DNE           Vertical Asymptotes ( )   Find the vertical asymptotes of each function, if any, and the limits on each side.       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       None       : (left), (right); : (both sides)       : (both sides); : (left), (right)       None       : (left), (right); : (both sides)       None       : (left), (right); : (both sides); : (left), (right)       None       None       None       None      Advanced Examples   Absolute Values and Roots   Evaluate each limit.                                         Trickier Left, Right, and Two-Sided Limits   For each function, find the limit from the left, the limit from the right, and the two-sided limit.     , as .   (both sides)     , as .   (both sides)     , as .   The denominator factors as  (both sides)     , as .   The denominator factors as  (both sides)     , as .   Undefined (left), (right), so DNE     , as .   (left), undefined (right), so DNE     Trickier Vertical Asymptotes   Find the vertical asymptotes of each function, and the limits on each side.       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), undefined (right)     "
},
{
  "id": "ex-infinite-limit-intro",
  "level": "2",
  "url": "sec-infinite-limits.html#ex-infinite-limit-intro",
  "type": "Example",
  "number": "1.3.1",
  "title": "Motivational Example for Infinite Limits.",
  "body": " Motivational Example for Infinite Limits  Consider the limit, Substituting gives which is undefined, but it's also not , like we have seen in many previous examples. Consider the graph of this function: Graph of .  Observe that at , the function doesn't really approach anything. More precisely,    As you approach from the right , the function's values go up and up .    As you approach from the left , the function's values go down and down .    You may recall from precalculus that this is called a vertical asymptote . Another way of analyzing this is with a table of values,                                  Recall that means approaching 3 from the right, and means approaching 3 from the left. Then, we can say,    As , we say that the values increase without bound , which means they grow larger than any number.    In a similar way, as , we say that values decrease without bound , which means they grow smaller (more negative) than any number.    To describe this with limits and symbols, we use infinity ( ) and negative infinity ( ), and say that, Also, the one-sided limits approach different things, so the two-sided limit does not exist (DNE). In other words,  "
},
{
  "id": "ex-reciprocal-infinite-limits",
  "level": "2",
  "url": "sec-infinite-limits.html#ex-reciprocal-infinite-limits",
  "type": "Example",
  "number": "1.3.2",
  "title": "Reciprocal Function and Its Limits.",
  "body": " Reciprocal Function and Its Limits  Consider the function . You may recall from precalculus the graph of this function: Graph of , and that it is called the reciprocal function .                                                      This function is undefined at , and if you plug in , you get , which is undefined, and in particular, similar to the previous example, it is not .    As , the values increase without bound.    As , the values decrease without bound.    In other words,   Graph of y = 1\/x. Points close to x = 0 go up without bound on the right and down without bound on the left.    The one-sided limits are not equal, so therefore, the two-sided limit does not exist (DNE), or, .  "
},
{
  "id": "ex-infinite-limits-one-over-x-squared",
  "level": "2",
  "url": "sec-infinite-limits.html#ex-infinite-limits-one-over-x-squared",
  "type": "Example",
  "number": "1.3.3",
  "title": "Infinite Limits for <span class=\"process-math\">\\(1\/x^2\\)<\/span>.",
  "body": " Infinite Limits for  Consider the function and its graph: Graph of . Again, this function is undefined at , and plugging in gives . However, as and as , the values both increase without bound. Consider a table of values,                                      In other words,   Graph of y = 1\/x^2. Points close to x = 0 go up without bound on both sides.    On both sides of , the values increase without bound. The one-sided limits are equal (and both ), so we can say that the two-sided limit exists, and is also equal to , Again, is a vertical asymptote of the function.  "
},
{
  "id": "thm-limits-one-over-x",
  "level": "2",
  "url": "sec-infinite-limits.html#thm-limits-one-over-x",
  "type": "Theorem",
  "number": "1.3.4",
  "title": "Limits of <span class=\"process-math\">\\(\\frac{1}{x}\\)<\/span> and <span class=\"process-math\">\\(\\frac{1}{x^2}\\)<\/span>.",
  "body": " Limits of and     "
},
{
  "id": "def-infinite-limits",
  "level": "2",
  "url": "sec-infinite-limits.html#def-infinite-limits",
  "type": "Definition",
  "number": "1.3.5",
  "title": "Infinite Limits.",
  "body": " Infinite Limits      approaches infinity as approaches , or, if increases without bound as approaches (but is not equal to ).     approaches negative infinity as approaches , or, if decreases without bound as approaches (but is not equal to ).     "
},
{
  "id": "subsec-infinite-limits-definition-6",
  "level": "2",
  "url": "sec-infinite-limits.html#subsec-infinite-limits-definition-6",
  "type": "Remark",
  "number": "1.3.6",
  "title": "",
  "body": " Collectively, both of these can be called an infinite limit .  "
},
{
  "id": "subsec-infinite-limits-definition-7",
  "level": "2",
  "url": "sec-infinite-limits.html#subsec-infinite-limits-definition-7",
  "type": "Remark",
  "number": "1.3.7",
  "title": "",
  "body": " Sometimes, textbooks write as to emphasize that it is positive infinity. However, both and mean the same thing.  "
},
{
  "id": "def-vertical-asymptote",
  "level": "2",
  "url": "sec-infinite-limits.html#def-vertical-asymptote",
  "type": "Definition",
  "number": "1.3.8",
  "title": "Vertical Asymptote.",
  "body": " Vertical Asymptote   A vertical line is a vertical asymptote of a function if approaches infinity or negative infinity as approaches from the left or right. In other words, if at least one of the following is true:   "
},
{
  "id": "subsec-infinite-limits-definition-15",
  "level": "2",
  "url": "sec-infinite-limits.html#subsec-infinite-limits-definition-15",
  "type": "Remark",
  "number": "1.3.9",
  "title": "",
  "body": " Technically, when we write that a limit equals  or , we are not saying that the limit exists, because a limit only exists if it approaches a real number, and or is not a real number. Put another way, in the traditional limit concept, the -values get closer and closer to , but here, the -values are not getting closer and closer to something called infinity .  However, this notation is still useful to describe how the function behaves near that value. Instead, we are saying that the limit does not exist, but also specifying how particularly it doesn't exist, which is because it approaches arbitrarily large positive or large negative values.  "
},
{
  "id": "ex-infinite-limit-signs",
  "level": "2",
  "url": "sec-infinite-limits.html#ex-infinite-limit-signs",
  "type": "Example",
  "number": "1.3.10",
  "title": "Using the Signs of the Numerator and Denominator.",
  "body": " Using the Signs of the Numerator and Denominator  Consider the limit, Substituting gives , which is undefined, but again, it's not . So, consider the one-sided limits, by plugging in numbers close to ,    From the right , say , then, Without a calculator, we can think of it as, Because, when you divide by a small number, you get a big number. And when you divide a negative number by a positive number, you get a negative number.    Similarly, from the left , say , then, Because again, dividing a number by a small number gives a big number, and dividing 2 negative numbers gives a positive.    To describe this in symbols, we can use the symbols and to represent a small positive and small negative number. Roughly, Then, for this example, The one-sided limits are not equal, so the two-sided limit does not exist (DNE).  "
},
{
  "id": "ex-infinite-limit-symbols",
  "level": "2",
  "url": "sec-infinite-limits.html#ex-infinite-limit-symbols",
  "type": "Example",
  "number": "1.3.11",
  "title": "Using the Symbols <span class=\"process-math\">\\(0+\\)<\/span> and <span class=\"process-math\">\\(0-\\)<\/span>.",
  "body": " Using the Symbols and  Substituting gives . Again, the denominator is 0, but the numerator is not 0. Using symbols, So, the two-sided limit does not exist (DNE).  "
},
{
  "id": "ex-infinite-limit-squared",
  "level": "2",
  "url": "sec-infinite-limits.html#ex-infinite-limit-squared",
  "type": "Example",
  "number": "1.3.12",
  "title": "A Squared Denominator.",
  "body": " A Squared Denominator  Substituting gives . This time, the denominator is squared, so it is positive on both sides of . In other words, it is on both sides, The one-sided limits are equal, so,  "
},
{
  "id": "ex-hole-and-asymptote",
  "level": "2",
  "url": "sec-infinite-limits.html#ex-hole-and-asymptote",
  "type": "Example",
  "number": "1.3.13",
  "title": "Function with a Hole and Vertical Asymptote.",
  "body": " Function with a Hole and Vertical Asymptote  Consider the function, Vertical asymptotes usually occur where the denominator is 0, so first, factor the numerator and denominator, The denominator is 0 at and , so consider the limit at each one. At , substituting gives . So, cancel the common factor of , This limit is just a number, not or . So, there is no vertical asymptote at . Instead, there is a hole at .  At , substituting into the simplified function gives , which is not . Using symbols, So, the only vertical asymptote is . In other words, the denominator being 0 doesn't always mean that there is a vertical asymptote. It could also be a hole.   Graph with a dashed vertical asymptote at x = -1 and a hole at (1, -1\/2).    "
},
{
  "id": "ex-finding-vertical-asymptotes",
  "level": "2",
  "url": "sec-infinite-limits.html#ex-finding-vertical-asymptotes",
  "type": "Example",
  "number": "1.3.14",
  "title": "Finding Vertical Asymptotes.",
  "body": " Finding Vertical Asymptotes  Find the vertical asymptotes of the function, and the limits on each side, First, factor the denominator, The denominator is 0 at and . Notice that by itself is a factor, so is one of the values. The numerator is not 0 at either of these, so both are vertical asymptotes.  At , the factor is a regular factor, so it is on the right and on the left. The numerator approaches 1, and the other factor just approaches 4. So, So, the two-sided limit at does not exist (DNE).  At , the factor is a square, so it is on both sides. The numerator approaches 3, and the other factor just approaches 2. So, The one-sided limits are equal, so,   Graph with vertical asymptotes x = 0, going opposite ways on each side, and x = 2, going up on both sides.    "
},
{
  "id": "subsec-infinite-limits-summary-4",
  "level": "2",
  "url": "sec-infinite-limits.html#subsec-infinite-limits-summary-4",
  "type": "Remark",
  "number": "1.3.15",
  "title": "",
  "body": " The rule of leading to \/ is true for all functions you're going to see, but isn't technically true always. One exception is if the denominator oscillates infinitely between positive and negative values, while also getting bigger. For example, , where for , both one-sided limits do not exist. Graph of . For example, approaching from the right, the function switches from a large positive to a large negative back and forth infinitely, so it doesn't approach nor .  "
},
{
  "id": "proj-inf-graph-1",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-graph-1",
  "type": "Exercise Group",
  "number": "1.3.16",
  "title": "Infinite Limits from a Graph (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Infinite Limits from a Graph ( )   Use the graph of to find each value.   Graph of f on a grid from x = -1 to 7, in three pieces, with dashed vertical lines at x = 2 and x = 4.                     DNE           Find the vertical asymptotes.   and   "
},
{
  "id": "proj-inf-graph-2",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-graph-2",
  "type": "Exercise Group",
  "number": "1.3.17",
  "title": "Four Vertical Asymptotes (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Four Vertical Asymptotes ( )   Use the graph of to find each value.   Graph of f on a grid from x = -8 to 8, in five pieces, with four dashed vertical lines.                                       DNE     Find the vertical asymptotes.   , , , and   "
},
{
  "id": "proj-inf-table-1",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-table-1",
  "type": "Exercise Group",
  "number": "1.3.18",
  "title": "Infinite Limits from a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Infinite Limits from a Table ( )   Use the table of values of to find each limit.                       undefined                                 DNE   "
},
{
  "id": "proj-inf-table-2",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-table-2",
  "type": "Exercise Group",
  "number": "1.3.19",
  "title": "Another Infinite Limit from a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Another Infinite Limit from a Table ( )   Use the table of values of to find each limit.                       undefined                                   "
},
{
  "id": "exer-inf-fill-table",
  "level": "2",
  "url": "sec-infinite-limits.html#exer-inf-fill-table",
  "type": "Checkpoint",
  "number": "1.3.20",
  "title": "Filling in a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Filling in a Table ( )   Fill in the table, and use it to find .                                        "
},
{
  "id": "proj-inf-evaluate-1",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-evaluate-1",
  "type": "Exercise Group",
  "number": "1.3.21",
  "title": "Evaluating Infinite Limits (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Evaluating Infinite Limits ( )   Evaluate each limit.                               DNE                                                                                                                                 "
},
{
  "id": "proj-inf-two-sided-1",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-two-sided-1",
  "type": "Exercise Group",
  "number": "1.3.22",
  "title": "Left, Right, and Two-Sided Limits (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Left, Right, and Two-Sided Limits ( )   For each function, find the limit from the left, the limit from the right, and the two-sided limit.     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE   "
},
{
  "id": "proj-inf-sign",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-sign",
  "type": "Exercise Group",
  "number": "1.3.23",
  "title": "Infinity or Negative Infinity (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Infinity or Negative Infinity ( )   Determine whether approaches or , from the left and from the right.     , as .   (left), (right)     , as .   (left), (right)     , as .   (both sides)     , as .   (both sides)     , as .   (left), (right)     , as .   (both sides)     , as .   (left), (right)     , as .   (left), (right)     , as .   (left), (right)     , as .   (left), (right)   "
},
{
  "id": "proj-inf-asymptotes-1",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-asymptotes-1",
  "type": "Exercise Group",
  "number": "1.3.24",
  "title": "Vertical Asymptotes (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Vertical Asymptotes ( )   Find the vertical asymptotes of each function, if any, and the limits on each side.       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (both sides)       : (left), (right)       : (both sides)       : (left), (right)       : (left), (right)   "
},
{
  "id": "proj-inf-graph-3",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-graph-3",
  "type": "Exercise Group",
  "number": "1.3.25",
  "title": "Holes, Jumps, and an Asymptote (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Holes, Jumps, and an Asymptote ( )   Use the graph of to find each value.   Graph of f from x = -4 to 6. Open circles at (-3, 2), (-1, 1), (1, 1), (3, -1). Dots at (-3, 0), (-1, -1), (3, 2).                                       Undefined       DNE                     "
},
{
  "id": "proj-inf-graph-4",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-graph-4",
  "type": "Exercise Group",
  "number": "1.3.26",
  "title": "A Jump and Two Asymptotes (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " A Jump and Two Asymptotes ( )   Use the graph of to find each value.   Graph of f from x = -4 to 6. Open circles at (-2, -1), (-2, 1) and (0, 2), and a dot at (3, 1).         DNE       Undefined                                         Find the vertical asymptotes.   and   "
},
{
  "id": "proj-inf-evaluate-2",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-evaluate-2",
  "type": "Exercise Group",
  "number": "1.3.27",
  "title": "Evaluating Infinite Limits (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Evaluating Infinite Limits ( )   Evaluate each limit.                                                                     "
},
{
  "id": "proj-inf-factoring",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-factoring",
  "type": "Exercise Group",
  "number": "1.3.28",
  "title": "Factoring the Denominator (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Factoring the Denominator ( )   Evaluate each limit, by factoring the denominator first.       DNE                                                                         DNE         "
},
{
  "id": "proj-inf-two-sided-2",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-two-sided-2",
  "type": "Exercise Group",
  "number": "1.3.29",
  "title": "Left, Right, and Two-Sided Limits (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Left, Right, and Two-Sided Limits ( )   For each function, find the limit from the left, the limit from the right, and the two-sided limit.     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE     , as .   (both sides)     , as .   (left), (right), so DNE     , as .   (left), (right), so DNE   "
},
{
  "id": "proj-inf-asymptotes-2",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-asymptotes-2",
  "type": "Exercise Group",
  "number": "1.3.30",
  "title": "Vertical Asymptotes (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Vertical Asymptotes ( )   Find the vertical asymptotes of each function, if any, and the limits on each side.       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (both sides)       : (both sides)       : (both sides)   "
},
{
  "id": "proj-inf-evaluate-3",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-evaluate-3",
  "type": "Exercise Group",
  "number": "1.3.31",
  "title": "Evaluating Infinite Limits (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Evaluating Infinite Limits ( )   Evaluate each limit.                                                                         DNE   "
},
{
  "id": "proj-inf-many-values",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-many-values",
  "type": "Exercise Group",
  "number": "1.3.32",
  "title": "One Function, Several Limits (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " One Function, Several Limits ( )   Evaluate each limit, for each of the given values.     , as , , , .   , , ,     , as , , , .   , , ,     , as , , , .   , , ,     , as , , , .   , , 0,     , as , .   ,     , as , .   ,     , as , , , .   , , 0,     , as , , , .   , , ,     , as , .   ,     , as , .   ,     , as , .   ,     , as , .   ,     , as , , , .   , , ,     , as , , , .   , , ,     , as , , , .   , , ,   "
},
{
  "id": "proj-inf-piecewise",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-piecewise",
  "type": "Exercise Group",
  "number": "1.3.33",
  "title": "A Piecewise Function (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " A Piecewise Function ( )   Consider the function, Find each value.                   DNE         "
},
{
  "id": "proj-inf-asymptotes-3",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-asymptotes-3",
  "type": "Exercise Group",
  "number": "1.3.34",
  "title": "Vertical Asymptotes (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Vertical Asymptotes ( )   Find the vertical asymptotes of each function, if any, and the limits on each side.       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       None       : (left), (right); : (both sides)       : (both sides); : (left), (right)       None       : (left), (right); : (both sides)       None       : (left), (right); : (both sides); : (left), (right)       None       None       None       None   "
},
{
  "id": "proj-inf-adv-evaluate",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-adv-evaluate",
  "type": "Exercise Group",
  "number": "1.3.35",
  "title": "Absolute Values and Roots.",
  "body": " Absolute Values and Roots   Evaluate each limit.                                       "
},
{
  "id": "proj-inf-adv-two-sided",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-adv-two-sided",
  "type": "Exercise Group",
  "number": "1.3.36",
  "title": "Trickier Left, Right, and Two-Sided Limits.",
  "body": " Trickier Left, Right, and Two-Sided Limits   For each function, find the limit from the left, the limit from the right, and the two-sided limit.     , as .   (both sides)     , as .   (both sides)     , as .   The denominator factors as  (both sides)     , as .   The denominator factors as  (both sides)     , as .   Undefined (left), (right), so DNE     , as .   (left), undefined (right), so DNE   "
},
{
  "id": "proj-inf-adv-asymptotes",
  "level": "2",
  "url": "sec-infinite-limits.html#proj-inf-adv-asymptotes",
  "type": "Exercise Group",
  "number": "1.3.37",
  "title": "Trickier Vertical Asymptotes.",
  "body": " Trickier Vertical Asymptotes   Find the vertical asymptotes of each function, and the limits on each side.       : (left), (right); : (left), (right)       : (left), (right); : (left), (right)       : (left), undefined (right)   "
},
{
  "id": "sec-limits-at-infinity",
  "level": "1",
  "url": "sec-limits-at-infinity.html",
  "type": "Section",
  "number": "1.4",
  "title": "Limits at Infinity and End Behavior",
  "body": " Limits at Infinity and End Behavior    Motivational Example for Limits at Infinity  Consider the function, and its graph: Graph of .   Graph of y = (x^2+3x)\/(x^2-1). Far to the right, the curve flattens out and gets close to the dashed line y = 1.    Previously, we would look at what happens near the vertical asymptotes, and . We can also consider what happens to the function as increases far to the right. As gets larger and larger, the graph flattens out, and gets closer and closer to a value of 1.  To see why, consider the values of the top and the bottom separately, as gets bigger and bigger,                                      Observe that as gets larger, the top and the bottom are about the same size. So, when you divide them, you get about 1.  This is because when is large, is much bigger than everything else. For example, when , is , but is only 3000, and the barely matters at all. In other words, the bigger power wins . We say that is the dominant term , on both the top and the bottom. You may recall from precalculus that the leading term of a polynomial dominates the other terms. So, for large , To describe this with limits, we say that, Here, means that is getting bigger and bigger, or is increasing without bound. Notice that the top and the bottom can both be factored, This is useful for finding the -intercepts and the vertical asymptotes, but it doesn't matter here. For large , only the dominant terms matter.  Similarly, look at what happens far to the left . For example, when , . Again, the dominant terms are and , so the function also approaches 1, We can also say that is a horizontal asymptote of the function.    Reciprocal Function  Consider the function again. Previously, we considered . This time, consider and .                                                    The top is always 1, but the bottom gets larger and larger. When you divide 1 by a bigger and bigger number, you get closer and closer to 0.   Graph of y = 1\/x. Far to the right and far to the left, the points get close to the x-axis.    In other words,     Limits at Infinity, Horizontal Asymptotes, and End Behavior  In summary,   Limits at Infinity      approaches as approaches infinity , or, if gets closer and closer to , as gets larger and larger (increases without bound).     approaches as approaches negative infinity , or, if gets closer and closer to , as gets larger and larger negative (decreases without bound).      Intuitively, means is going far to the right on the number line (and means going far to the left on the number line).   Number line with both ends shaded. Jumps to the right get bigger toward infinity, and to the left toward negative infinity.     Horizontal Asymptotes   A line is a horizontal asymptote of if approaches as approaches or . In other words, either,    In other words, limits at infinity and horizontal asymptotes are both describing the same behavior,   Two boxes joined by an arrow labeled same thing: a limit at infinity equal to b, and a graph approaching the line y = b.      Curve that approaches the dashed line y = L from below on the right only.     Curve that approaches the dashed line y = L from above on the left only.      Curve that approaches the dashed line y = L from above on both sides.     Similar to infinite limits, the symbol is not a number. Instead, it is used to describe the behavior of a function when the value of its input grows very large.  Related to this, recall that with the standard limit , approaches in that the distance from to gets smaller and smaller. With ,  approaches infinity doesn't similarly mean that the distance between and becomes smaller and smaller , because that doesn't make sense. Instead,    approaches means becomes larger and larger positive    Similarly, approaches means becomes larger and larger negative     The end behavior of a function are the limits and .  Substitute values which are large positive or large negative, and this will typically approximate the end behavior.    Infinite Limits at Infinity  Some functions do not approach any number as increases, because the function just keeps going up, or keeps going down. To describe this, we can use infinite limits, from the previous section.   End Behavior of  Consider the function .   Graph of y = x^2, which goes up on the left and up on the right.    As you go to the right, goes up. For example, , , and . It never settles down to a number, it just keeps increasing without bound. So, we say that the limit is infinity, As you go to the left, also goes up, because the square of a negative number is positive. So,    End Behavior of  Consider the function .   Graph of y = x^3, which goes down on the left and up on the right.    As you go to the right, goes up. However, as you go to the left, goes down , because the cube of a negative number is negative. For example, . So,   You may recall this from precalculus, as the end behavior of a polynomial function. There, we would say that goes up on both sides ( ), and goes down on the left and up on the right ( ). Limits are just another way to write this.  In general, a function can go up or down, on the right or on the left, so there are 4 possibilities.   Infinite Limits at Infinity    approaches infinity as approaches infinity , or , if increases without bound as increases without bound. The other 3 are similar,     Curve that goes up as x goes to the right.     Curve that goes down as x goes to the right.       Curve that goes up as x goes to the left.     Curve that goes down as x goes to the left.        For powers of , it depends on if the power is even or odd. Every even power behaves like , and every odd power behaves like .   Limits at Infinity for Powers of   Let be a positive integer.    If is even, then    If is odd, then        Graphs of x^2, x^4 and x^6, which all go up on both sides.     Graphs of x^3, x^5 and x^7, which all go down on the left and up on the right.      The Bigger Power Wins  Consider the limit, At first, it seems like is winning,                                However, the bigger power eventually wins, no matter what the coefficients are. The dominant term is , so    A Negative Leading Coefficient  Consider the limit, The dominant term is . When is a large negative number, is also negative (because 5 is odd), and then multiplying by makes it positive. So,   In general, for polynomials with multiple terms, they behave like their highest degree term (or leading term ). Intuitively, this is because the highest degree term is the biggest in size (or dominant ) when is large, so it is the most influential when determining the limit. Therefore, to find the end behavior of a polynomial, you should just look at its leading term.    The limit of a polynomial is the same as just the limit of its leading term, or,    Therefore, every polynomial function approaches either or as increases without bound in either direction, depending on the degree of the polynomial, and the sign of its leading coefficient (positive or negative).    Summary of Polynomials and End Behavior  In summary,    For a polynomial function , its end behavior is given by,   Table of the end behavior of a polynomial, for even or odd degree, and a positive or negative leading coefficient.        Powers of in the Denominator  Previously, we saw that approaches 0. What about bigger powers of in the denominator, like and ?   Comparing Powers of in the Denominator  Consider a table of values,                                Observe that they all approach 0. In fact, the bigger the power, the faster it approaches 0. This is because and get very large, and when you divide 1 by a very large number, you get a number very close to 0.    Graph of y = 1\/x^2, which approaches 0 from above on both sides.     Graph of y = 1\/x^3, which approaches 0 from above on the right and from below on the left.     The only difference is on the left. There, is positive, so it approaches 0 from above, and is negative, so it approaches 0 from below. Either way, the limit is 0.   In summary, just like , will also go to 0 as and . Similarly, will do the same thing. In general, any power of in the denominator will go to 0, as long as that power is positive.  Also, the number on the top doesn't matter. For example, also approaches 0, because 5 divided by a very large number is still very close to 0. In general,   Powers of in the Denominator   (for , as long as is defined for negative ).    The power doesn't have to be a whole number. For example, approaches 0 as . However, technically we can't consider , because is not defined for negative .    Limits at Infinity for Rational Functions  For rational functions (functions which are written as fractions), we can use the same dominance analysis as with polynomials, applied to both the numerator and denominator.  So, it depends on which one wins, the top or the bottom, or if it's a tie.   A Tie  Consider the limit, The dominant term on the top is , and on the bottom is . Similar to the first example, they have the same power, so it's a tie. So, for large , The cancels, and what is left is just the ratio of the leading coefficients. So, Similarly, the limit as is also .    The Bottom Wins  Consider the limit, The dominant term on the top is , and on the bottom is . So, for large , and approaches 0. For example, when , the top is about 4000, but the bottom is about a million. So, Similarly, the limit as is also 0.    The Top Wins  When the top wins, the limit is infinite. However, it could be or , and it depends on if is approaching or . To determine which one, look at what is left after simplifying the dominant terms. For example, consider the function, For large , So, it behaves like . On the right, it goes up, and on the left, it goes down,    The Top Wins, Same on Both Sides  Consider the function, For large , So, it behaves like , which goes up on both sides,   In summary, recall that a rational function is of the form, A rational function behaves like the ratio of the terms of highest degree in the numerator and denominator, as .    Let be polynomial functions, so the degree of is , the degree of is , the leading coefficient of is , and the leading coefficient of is . Then,    If (degree of numerator is less than degree of the denominator), then,    If (degree of numerator is equal to degree of the denominator), then,    If (degree of numerator is greater than degree of the denominator), then the limits at infinity do not exist, but instead are equal to or , based on their signs (positive or negative) and difference between the powers. Also, there is no horizontal asymptote.        Dividing by the Highest Power of  So far, we ignored the smaller terms, because they barely matter. To show this algebraically, to determine the limit at infinity of a rational function, divide the numerator and denominator by the highest power of appearing in the denominator. Combined with the fact that .   Dividing When the Powers Are Equal  Consider the limit, The highest power of in the denominator is , so divide every term by , The smaller terms turned into and , which approach 0. This is why we can ignore them.    Dividing When the Bottom Wins  Consider the limit, The highest power of in the denominator is , so divide every term by ,    Dividing When the Top Wins  Consider the limit, The highest power of in the denominator is , so divide every term by , The bottom approaches 5, but the top increases without bound, because of the . So, the limit is .   In summary, to find the limit of a rational function,    Divide the numerator and denominator by the highest power of in the denominator    Use the fact that (if )      More on Horizontal Asymptotes  So far, the graph approached the same number on both sides, or it didn't approach a number at all. However, there are a few other possibilities.   Different on Each Side  Consider the function, and a table of values, on the right and on the left,                                            Observe that on the right, it approaches 2, but on the left, it approaches . This is because for large ,    On the right, , so this is    On the left, , so this is .     Graph that approaches the dashed line y = 2 on the right and the dashed line y = -2 on the left.    Therefore, and the function has two horizontal asymptotes, and .   In general, a function can have 0, 1, or 2 horizontal asymptotes. This is because horizontal asymptotes come from the limit at and , and there are only at most 2 of these. In other words, the number of horizontal asymptotes depends on whether the function has limits as and as , and if they are the same or not.  In contrast, a function can have infinitely many vertical asymptotes (because vertical asymptotes come from values not included in the domain, and there can be infinitely many of these).  It turns out that a rational function (a ratio of two polynomial functions) can have at most 1 horizontal asymptote.   Crossing the Asymptote  Consider the function, The dominant terms are and , so it approaches 1 on both sides, and the horizontal asymptote is .   Graph that crosses the dashed line y = 1 at (-1, 1) and (1, 1), and approaches it on both sides.    This function actually crosses its horizontal asymptote, as pictured in the graph, at and . To find where it crosses algebraically, we want to find where , so set the function equal to 1, and solve for ,   In general, a function can intersect its horizontal asymptotes. A common simplified definition in textbooks is that an asymptote is a line that is approached but never touched by the function, which is technically not true, and is a common misconception. However, it is true that a function cannot intersect its vertical asymptote. This is because a vertical asymptote represents an value that is not in the domain of the function, so it cannot have a point at that value.  In fact, a function can intersect its horizontal asymptote infinitely many times, as shown in the next example.   Crossing Infinitely Many Times  For example, the function has a horizontal asymptote of (the -axis), and the function has infinitely many -intercepts. In particular, it has -intercepts at where is an integer.   Graph of y = (sin x)\/x, a wave that gets smaller on both sides and keeps crossing the x-axis.    The top is always between and 1, but the bottom gets larger and larger, so the function gets closer and closer to 0, even though it keeps crossing it.   In general, these are some of the possibilities,     Curve that approaches the dashed line y = L on the right and the dashed line y = M on the left.     Curve that crosses the dashed line y = L in the middle, and approaches it on both sides.       Wave that keeps crossing the dashed line y = L, and gets closer to it on the right.     Curve that goes up on the right and down on the left.        Examples   Horizontal Asymptotes from a Graph ( )   Use the graph of to find each value.   Graph of f from x = -15 to 15, with two dashed horizontal lines.                   Find the horizontal asymptotes.   and     Horizontal and Vertical Asymptotes from a Graph ( )   Use the graph of to find each value.   Graph of f from x = -4 to 6, in two pieces, with two dashed horizontal lines and one dashed vertical line.                               Find the horizontal asymptotes.   and     Find the vertical asymptotes.       Limits at Infinity from a Table ( )   Use the table of values of to estimate each limit.                                               Filling in a Table ( )   Fill in the table, and use it to estimate and .                                    3 (both)    Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                                 Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                                 Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                               Limits on Both Ends ( )   For each function, find and .       (both)       (both)       (both)       and       (both)       0 (both)       2 (both)       and       2 (both)       and       1 (both)       (both)       (both)       0 (both)       and       (both)       and       5 (both)       0 (both)     Horizontal Asymptotes ( )   Find the horizontal asymptote of each function, if any.                                                                 Horizontal and Vertical Asymptotes ( )   Find the horizontal and vertical asymptotes of each function, if any.       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;     Horizontal and Vertical Asymptotes ( )   Find the horizontal and vertical asymptotes of each function, if any.       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;     Asymptotes from a Graph ( )   Use the graph of to find each value.   Graph of f from x = -7 to 8, in four pieces, with a dot at (-2, 1).                                           Find the horizontal asymptotes.   and     Find the vertical asymptotes.   , , and     Asymptotes and Jumps from a Graph ( )   Use the graph of to find each value.   Graph of f from x = -7 to 10. Dots at (-3, -2), (2, 3) and (4, 1), and open circles at (-3, 0) and (4, 2).                                 DNE                                   Find the horizontal asymptotes.   and     Find the vertical asymptotes.   and     Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                                 Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                                 Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                                 Limits on Both Ends ( )   For each function, find and .       (both)       and       and       0 (both)       (both)       (both)       (both)       (both)       2 (both)       (both)       0 (both)       3 (both)       and       and       7 (both)       0 (both)       and       2 (both)       and       and       (both)       0 (both)       and       (both)       4 (both)       (both)     Dominant Terms ( )   For each function, use the dominant terms to find the simpler function that it behaves like for large . Then, find the horizontal asymptote, if any.       , no horizontal asymptote       , so the horizontal asymptote is       , no horizontal asymptote       3, so the horizontal asymptote is       , no horizontal asymptote       , so the horizontal asymptote is       2, so the horizontal asymptote is       , no horizontal asymptote       , no horizontal asymptote       , no horizontal asymptote       2, so the horizontal asymptote is       , no horizontal asymptote       , no horizontal asymptote       , no horizontal asymptote       , no horizontal asymptote       , no horizontal asymptote       , so the horizontal asymptote is       , no horizontal asymptote     Horizontal Asymptotes ( )   Find the horizontal asymptote of each function, if any.                                     None                       Horizontal and Vertical Asymptotes ( )   Find the horizontal and vertical asymptotes of each function, if any.       ; and       ; and       ; and       ;       ; and       ; and       ; and       ; and       ;       ; and       ; and       ; and       ;       ; and       ; and       ;       ;       ; and       ; and       ;       ; and       ; and       ;       ; and       ; and       ; and     Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                           Limits on Both Ends ( )   For each function, find and .       (both)       (both)       and       (both)       (both)       (both)       (both)       (both)       (both)       (both)       4 (both)       5 (both)       (both)       and       1 (both)     Horizontal and Vertical Asymptotes ( )   Find the horizontal and vertical asymptotes of each function, if any.       , no vertical asymptotes       ;       None       , no vertical asymptotes       ; and       No horizontal asymptote;       No horizontal asymptote;       ; and       ;       ;       ; and       None       ; and       ; and       ; , , and       ; and       ; and       No horizontal asymptote; and      Advanced Examples   A Piecewise Function   Consider the function, Find each value.                             Another Piecewise Function   Consider the function, Find each value.                             Trickier Limits at Infinity   Evaluate each limit.                             Factored Polynomials   For each function, find and .       (both)       and       and       and     Factored Rational Functions   Find the horizontal asymptote of each function, if any.                 An Unknown Power   Let , where is a whole number. For which values of is the horizontal asymptote ?      A Cubic Denominator   Find the horizontal and vertical asymptotes of .   is a zero of the denominator  ; , , and    Crossing the Horizontal Asymptote   Find the point where the graph of crosses its horizontal asymptote.   Find the horizontal asymptote first, then set equal to it     "
},
{
  "id": "ex-limit-at-infinity-intro",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-limit-at-infinity-intro",
  "type": "Example",
  "number": "1.4.1",
  "title": "Motivational Example for Limits at Infinity.",
  "body": " Motivational Example for Limits at Infinity  Consider the function, and its graph: Graph of .   Graph of y = (x^2+3x)\/(x^2-1). Far to the right, the curve flattens out and gets close to the dashed line y = 1.    Previously, we would look at what happens near the vertical asymptotes, and . We can also consider what happens to the function as increases far to the right. As gets larger and larger, the graph flattens out, and gets closer and closer to a value of 1.  To see why, consider the values of the top and the bottom separately, as gets bigger and bigger,                                      Observe that as gets larger, the top and the bottom are about the same size. So, when you divide them, you get about 1.  This is because when is large, is much bigger than everything else. For example, when , is , but is only 3000, and the barely matters at all. In other words, the bigger power wins . We say that is the dominant term , on both the top and the bottom. You may recall from precalculus that the leading term of a polynomial dominates the other terms. So, for large , To describe this with limits, we say that, Here, means that is getting bigger and bigger, or is increasing without bound. Notice that the top and the bottom can both be factored, This is useful for finding the -intercepts and the vertical asymptotes, but it doesn't matter here. For large , only the dominant terms matter.  Similarly, look at what happens far to the left . For example, when , . Again, the dominant terms are and , so the function also approaches 1, We can also say that is a horizontal asymptote of the function.  "
},
{
  "id": "ex-reciprocal-at-infinity",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-reciprocal-at-infinity",
  "type": "Example",
  "number": "1.4.2",
  "title": "Reciprocal Function.",
  "body": " Reciprocal Function  Consider the function again. Previously, we considered . This time, consider and .                                                    The top is always 1, but the bottom gets larger and larger. When you divide 1 by a bigger and bigger number, you get closer and closer to 0.   Graph of y = 1\/x. Far to the right and far to the left, the points get close to the x-axis.    In other words,  "
},
{
  "id": "def-limits-at-infinity",
  "level": "2",
  "url": "sec-limits-at-infinity.html#def-limits-at-infinity",
  "type": "Definition",
  "number": "1.4.3",
  "title": "Limits at Infinity.",
  "body": " Limits at Infinity      approaches as approaches infinity , or, if gets closer and closer to , as gets larger and larger (increases without bound).     approaches as approaches negative infinity , or, if gets closer and closer to , as gets larger and larger negative (decreases without bound).     "
},
{
  "id": "def-horizontal-asymptotes",
  "level": "2",
  "url": "sec-limits-at-infinity.html#def-horizontal-asymptotes",
  "type": "Definition",
  "number": "1.4.4",
  "title": "Horizontal Asymptotes.",
  "body": " Horizontal Asymptotes   A line is a horizontal asymptote of if approaches as approaches or . In other words, either,   "
},
{
  "id": "subsec-limits-at-infinity-definition-11",
  "level": "2",
  "url": "sec-limits-at-infinity.html#subsec-limits-at-infinity-definition-11",
  "type": "Remark",
  "number": "1.4.5",
  "title": "",
  "body": " Similar to infinite limits, the symbol is not a number. Instead, it is used to describe the behavior of a function when the value of its input grows very large.  Related to this, recall that with the standard limit , approaches in that the distance from to gets smaller and smaller. With ,  approaches infinity doesn't similarly mean that the distance between and becomes smaller and smaller , because that doesn't make sense. Instead,    approaches means becomes larger and larger positive    Similarly, approaches means becomes larger and larger negative    "
},
{
  "id": "subsec-limits-at-infinity-definition-12",
  "level": "2",
  "url": "sec-limits-at-infinity.html#subsec-limits-at-infinity-definition-12",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "end behavior "
},
{
  "id": "ex-x-squared-end-behavior",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-x-squared-end-behavior",
  "type": "Example",
  "number": "1.4.6",
  "title": "End Behavior of <span class=\"process-math\">\\(x^2\\)<\/span>.",
  "body": " End Behavior of  Consider the function .   Graph of y = x^2, which goes up on the left and up on the right.    As you go to the right, goes up. For example, , , and . It never settles down to a number, it just keeps increasing without bound. So, we say that the limit is infinity, As you go to the left, also goes up, because the square of a negative number is positive. So,  "
},
{
  "id": "ex-x-cubed-end-behavior",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-x-cubed-end-behavior",
  "type": "Example",
  "number": "1.4.7",
  "title": "End Behavior of <span class=\"process-math\">\\(x^3\\)<\/span>.",
  "body": " End Behavior of  Consider the function .   Graph of y = x^3, which goes down on the left and up on the right.    As you go to the right, goes up. However, as you go to the left, goes down , because the cube of a negative number is negative. For example, . So,  "
},
{
  "id": "def-infinite-limits-at-infinity",
  "level": "2",
  "url": "sec-limits-at-infinity.html#def-infinite-limits-at-infinity",
  "type": "Definition",
  "number": "1.4.8",
  "title": "Infinite Limits at Infinity.",
  "body": " Infinite Limits at Infinity    approaches infinity as approaches infinity , or , if increases without bound as increases without bound. The other 3 are similar,     Curve that goes up as x goes to the right.     Curve that goes down as x goes to the right.       Curve that goes up as x goes to the left.     Curve that goes down as x goes to the left.       "
},
{
  "id": "thm-powers-at-infinity",
  "level": "2",
  "url": "sec-limits-at-infinity.html#thm-powers-at-infinity",
  "type": "Theorem",
  "number": "1.4.9",
  "title": "Limits at Infinity for Powers of <span class=\"process-math\">\\(x\\)<\/span>.",
  "body": " Limits at Infinity for Powers of   Let be a positive integer.    If is even, then    If is odd, then     "
},
{
  "id": "ex-bigger-power-wins",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-bigger-power-wins",
  "type": "Example",
  "number": "1.4.10",
  "title": "The Bigger Power Wins.",
  "body": " The Bigger Power Wins  Consider the limit, At first, it seems like is winning,                                However, the bigger power eventually wins, no matter what the coefficients are. The dominant term is , so  "
},
{
  "id": "ex-negative-leading-coefficient",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-negative-leading-coefficient",
  "type": "Example",
  "number": "1.4.11",
  "title": "A Negative Leading Coefficient.",
  "body": " A Negative Leading Coefficient  Consider the limit, The dominant term is . When is a large negative number, is also negative (because 5 is odd), and then multiplying by makes it positive. So,  "
},
{
  "id": "subsec-infinite-limits-at-infinity-13",
  "level": "2",
  "url": "sec-limits-at-infinity.html#subsec-infinite-limits-at-infinity-13",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "dominant "
},
{
  "id": "thm-polynomial-leading-term",
  "level": "2",
  "url": "sec-limits-at-infinity.html#thm-polynomial-leading-term",
  "type": "Theorem",
  "number": "1.4.12",
  "title": "",
  "body": "  The limit of a polynomial is the same as just the limit of its leading term, or,   "
},
{
  "id": "thm-polynomial-end-behavior",
  "level": "2",
  "url": "sec-limits-at-infinity.html#thm-polynomial-end-behavior",
  "type": "Theorem",
  "number": "1.4.13",
  "title": "",
  "body": "  For a polynomial function , its end behavior is given by,   Table of the end behavior of a polynomial, for even or odd degree, and a positive or negative leading coefficient.     "
},
{
  "id": "ex-powers-in-denominator",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-powers-in-denominator",
  "type": "Example",
  "number": "1.4.14",
  "title": "Comparing Powers of <span class=\"process-math\">\\(x\\)<\/span> in the Denominator.",
  "body": " Comparing Powers of in the Denominator  Consider a table of values,                                Observe that they all approach 0. In fact, the bigger the power, the faster it approaches 0. This is because and get very large, and when you divide 1 by a very large number, you get a number very close to 0.    Graph of y = 1\/x^2, which approaches 0 from above on both sides.     Graph of y = 1\/x^3, which approaches 0 from above on the right and from below on the left.     The only difference is on the left. There, is positive, so it approaches 0 from above, and is negative, so it approaches 0 from below. Either way, the limit is 0.  "
},
{
  "id": "thm-powers-in-denominator",
  "level": "2",
  "url": "sec-limits-at-infinity.html#thm-powers-in-denominator",
  "type": "Theorem",
  "number": "1.4.15",
  "title": "Powers of <span class=\"process-math\">\\(x\\)<\/span> in the Denominator.",
  "body": " Powers of in the Denominator   (for , as long as is defined for negative ).   "
},
{
  "id": "ex-tie",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-tie",
  "type": "Example",
  "number": "1.4.16",
  "title": "A Tie.",
  "body": " A Tie  Consider the limit, The dominant term on the top is , and on the bottom is . Similar to the first example, they have the same power, so it's a tie. So, for large , The cancels, and what is left is just the ratio of the leading coefficients. So, Similarly, the limit as is also .  "
},
{
  "id": "ex-bottom-wins",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-bottom-wins",
  "type": "Example",
  "number": "1.4.17",
  "title": "The Bottom Wins.",
  "body": " The Bottom Wins  Consider the limit, The dominant term on the top is , and on the bottom is . So, for large , and approaches 0. For example, when , the top is about 4000, but the bottom is about a million. So, Similarly, the limit as is also 0.  "
},
{
  "id": "ex-top-wins",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-top-wins",
  "type": "Example",
  "number": "1.4.18",
  "title": "The Top Wins.",
  "body": " The Top Wins  When the top wins, the limit is infinite. However, it could be or , and it depends on if is approaching or . To determine which one, look at what is left after simplifying the dominant terms. For example, consider the function, For large , So, it behaves like . On the right, it goes up, and on the left, it goes down,  "
},
{
  "id": "ex-top-wins-both",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-top-wins-both",
  "type": "Example",
  "number": "1.4.19",
  "title": "The Top Wins, Same on Both Sides.",
  "body": " The Top Wins, Same on Both Sides  Consider the function, For large , So, it behaves like , which goes up on both sides,  "
},
{
  "id": "thm-rational-at-infinity",
  "level": "2",
  "url": "sec-limits-at-infinity.html#thm-rational-at-infinity",
  "type": "Theorem",
  "number": "1.4.20",
  "title": "",
  "body": "  Let be polynomial functions, so the degree of is , the degree of is , the leading coefficient of is , and the leading coefficient of is . Then,    If (degree of numerator is less than degree of the denominator), then,    If (degree of numerator is equal to degree of the denominator), then,    If (degree of numerator is greater than degree of the denominator), then the limits at infinity do not exist, but instead are equal to or , based on their signs (positive or negative) and difference between the powers. Also, there is no horizontal asymptote.     "
},
{
  "id": "ex-divide-tie",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-divide-tie",
  "type": "Example",
  "number": "1.4.21",
  "title": "Dividing When the Powers Are Equal.",
  "body": " Dividing When the Powers Are Equal  Consider the limit, The highest power of in the denominator is , so divide every term by , The smaller terms turned into and , which approach 0. This is why we can ignore them.  "
},
{
  "id": "ex-divide-bottom-wins",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-divide-bottom-wins",
  "type": "Example",
  "number": "1.4.22",
  "title": "Dividing When the Bottom Wins.",
  "body": " Dividing When the Bottom Wins  Consider the limit, The highest power of in the denominator is , so divide every term by ,  "
},
{
  "id": "ex-divide-top-wins",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-divide-top-wins",
  "type": "Example",
  "number": "1.4.23",
  "title": "Dividing When the Top Wins.",
  "body": " Dividing When the Top Wins  Consider the limit, The highest power of in the denominator is , so divide every term by , The bottom approaches 5, but the top increases without bound, because of the . So, the limit is .  "
},
{
  "id": "ex-different-each-side",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-different-each-side",
  "type": "Example",
  "number": "1.4.24",
  "title": "Different on Each Side.",
  "body": " Different on Each Side  Consider the function, and a table of values, on the right and on the left,                                            Observe that on the right, it approaches 2, but on the left, it approaches . This is because for large ,    On the right, , so this is    On the left, , so this is .     Graph that approaches the dashed line y = 2 on the right and the dashed line y = -2 on the left.    Therefore, and the function has two horizontal asymptotes, and .  "
},
{
  "id": "ex-crossing-asymptote",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-crossing-asymptote",
  "type": "Example",
  "number": "1.4.25",
  "title": "Crossing the Asymptote.",
  "body": " Crossing the Asymptote  Consider the function, The dominant terms are and , so it approaches 1 on both sides, and the horizontal asymptote is .   Graph that crosses the dashed line y = 1 at (-1, 1) and (1, 1), and approaches it on both sides.    This function actually crosses its horizontal asymptote, as pictured in the graph, at and . To find where it crosses algebraically, we want to find where , so set the function equal to 1, and solve for ,  "
},
{
  "id": "ex-crossing-infinitely",
  "level": "2",
  "url": "sec-limits-at-infinity.html#ex-crossing-infinitely",
  "type": "Example",
  "number": "1.4.26",
  "title": "Crossing Infinitely Many Times.",
  "body": " Crossing Infinitely Many Times  For example, the function has a horizontal asymptote of (the -axis), and the function has infinitely many -intercepts. In particular, it has -intercepts at where is an integer.   Graph of y = (sin x)\/x, a wave that gets smaller on both sides and keeps crossing the x-axis.    The top is always between and 1, but the bottom gets larger and larger, so the function gets closer and closer to 0, even though it keeps crossing it.  "
},
{
  "id": "proj-end-graph-1",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-graph-1",
  "type": "Exercise Group",
  "number": "1.4.27",
  "title": "Horizontal Asymptotes from a Graph (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Horizontal Asymptotes from a Graph ( )   Use the graph of to find each value.   Graph of f from x = -15 to 15, with two dashed horizontal lines.                   Find the horizontal asymptotes.   and   "
},
{
  "id": "proj-end-graph-2",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-graph-2",
  "type": "Exercise Group",
  "number": "1.4.28",
  "title": "Horizontal and Vertical Asymptotes from a Graph (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Horizontal and Vertical Asymptotes from a Graph ( )   Use the graph of to find each value.   Graph of f from x = -4 to 6, in two pieces, with two dashed horizontal lines and one dashed vertical line.                               Find the horizontal asymptotes.   and     Find the vertical asymptotes.     "
},
{
  "id": "proj-end-table",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-table",
  "type": "Exercise Group",
  "number": "1.4.29",
  "title": "Limits at Infinity from a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Limits at Infinity from a Table ( )   Use the table of values of to estimate each limit.                                             "
},
{
  "id": "exer-end-fill-table",
  "level": "2",
  "url": "sec-limits-at-infinity.html#exer-end-fill-table",
  "type": "Checkpoint",
  "number": "1.4.30",
  "title": "Filling in a Table (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Filling in a Table ( )   Fill in the table, and use it to estimate and .                                    3 (both)  "
},
{
  "id": "proj-end-evaluate-1",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-evaluate-1",
  "type": "Exercise Group",
  "number": "1.4.31",
  "title": "Evaluating Limits at Infinity (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                               "
},
{
  "id": "proj-end-evaluate-2",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-evaluate-2",
  "type": "Exercise Group",
  "number": "1.4.32",
  "title": "Evaluating Limits at Infinity (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                               "
},
{
  "id": "proj-end-evaluate-3",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-evaluate-3",
  "type": "Exercise Group",
  "number": "1.4.33",
  "title": "Evaluating Limits at Infinity (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                             "
},
{
  "id": "proj-end-both-1",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-both-1",
  "type": "Exercise Group",
  "number": "1.4.34",
  "title": "Limits on Both Ends (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Limits on Both Ends ( )   For each function, find and .       (both)       (both)       (both)       and       (both)       0 (both)       2 (both)       and       2 (both)       and       1 (both)       (both)       (both)       0 (both)       and       (both)       and       5 (both)       0 (both)   "
},
{
  "id": "proj-end-ha-1",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-ha-1",
  "type": "Exercise Group",
  "number": "1.4.35",
  "title": "Horizontal Asymptotes (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Horizontal Asymptotes ( )   Find the horizontal asymptote of each function, if any.                                                               "
},
{
  "id": "proj-end-asymptotes-1",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-asymptotes-1",
  "type": "Exercise Group",
  "number": "1.4.36",
  "title": "Horizontal and Vertical Asymptotes (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Horizontal and Vertical Asymptotes ( )   Find the horizontal and vertical asymptotes of each function, if any.       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;   "
},
{
  "id": "proj-end-asymptotes-2",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-asymptotes-2",
  "type": "Exercise Group",
  "number": "1.4.37",
  "title": "Horizontal and Vertical Asymptotes (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Horizontal and Vertical Asymptotes ( )   Find the horizontal and vertical asymptotes of each function, if any.       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;       ;   "
},
{
  "id": "proj-end-graph-3",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-graph-3",
  "type": "Exercise Group",
  "number": "1.4.38",
  "title": "Asymptotes from a Graph (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Asymptotes from a Graph ( )   Use the graph of to find each value.   Graph of f from x = -7 to 8, in four pieces, with a dot at (-2, 1).                                           Find the horizontal asymptotes.   and     Find the vertical asymptotes.   , , and   "
},
{
  "id": "proj-end-graph-4",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-graph-4",
  "type": "Exercise Group",
  "number": "1.4.39",
  "title": "Asymptotes and Jumps from a Graph (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Asymptotes and Jumps from a Graph ( )   Use the graph of to find each value.   Graph of f from x = -7 to 10. Dots at (-3, -2), (2, 3) and (4, 1), and open circles at (-3, 0) and (4, 2).                                 DNE                                   Find the horizontal asymptotes.   and     Find the vertical asymptotes.   and   "
},
{
  "id": "proj-end-evaluate-4",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-evaluate-4",
  "type": "Exercise Group",
  "number": "1.4.40",
  "title": "Evaluating Limits at Infinity (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                               "
},
{
  "id": "proj-end-evaluate-5",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-evaluate-5",
  "type": "Exercise Group",
  "number": "1.4.41",
  "title": "Evaluating Limits at Infinity (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                               "
},
{
  "id": "proj-end-evaluate-6",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-evaluate-6",
  "type": "Exercise Group",
  "number": "1.4.42",
  "title": "Evaluating Limits at Infinity (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                                                                               "
},
{
  "id": "proj-end-both-2",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-both-2",
  "type": "Exercise Group",
  "number": "1.4.43",
  "title": "Limits on Both Ends (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Limits on Both Ends ( )   For each function, find and .       (both)       and       and       0 (both)       (both)       (both)       (both)       (both)       2 (both)       (both)       0 (both)       3 (both)       and       and       7 (both)       0 (both)       and       2 (both)       and       and       (both)       0 (both)       and       (both)       4 (both)       (both)   "
},
{
  "id": "proj-end-dominant",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-dominant",
  "type": "Exercise Group",
  "number": "1.4.44",
  "title": "Dominant Terms (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Dominant Terms ( )   For each function, use the dominant terms to find the simpler function that it behaves like for large . Then, find the horizontal asymptote, if any.       , no horizontal asymptote       , so the horizontal asymptote is       , no horizontal asymptote       3, so the horizontal asymptote is       , no horizontal asymptote       , so the horizontal asymptote is       2, so the horizontal asymptote is       , no horizontal asymptote       , no horizontal asymptote       , no horizontal asymptote       2, so the horizontal asymptote is       , no horizontal asymptote       , no horizontal asymptote       , no horizontal asymptote       , no horizontal asymptote       , no horizontal asymptote       , so the horizontal asymptote is       , no horizontal asymptote   "
},
{
  "id": "proj-end-ha-2",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-ha-2",
  "type": "Exercise Group",
  "number": "1.4.45",
  "title": "Horizontal Asymptotes (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Horizontal Asymptotes ( )   Find the horizontal asymptote of each function, if any.                                     None                     "
},
{
  "id": "proj-end-asymptotes-3",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-asymptotes-3",
  "type": "Exercise Group",
  "number": "1.4.46",
  "title": "Horizontal and Vertical Asymptotes (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Horizontal and Vertical Asymptotes ( )   Find the horizontal and vertical asymptotes of each function, if any.       ; and       ; and       ; and       ;       ; and       ; and       ; and       ; and       ;       ; and       ; and       ; and       ;       ; and       ; and       ;       ;       ; and       ; and       ;       ; and       ; and       ;       ; and       ; and       ; and   "
},
{
  "id": "proj-end-evaluate-7",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-evaluate-7",
  "type": "Exercise Group",
  "number": "1.4.47",
  "title": "Evaluating Limits at Infinity (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Evaluating Limits at Infinity ( )   Evaluate each limit.                                                                                                         "
},
{
  "id": "proj-end-both-3",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-both-3",
  "type": "Exercise Group",
  "number": "1.4.48",
  "title": "Limits on Both Ends (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Limits on Both Ends ( )   For each function, find and .       (both)       (both)       and       (both)       (both)       (both)       (both)       (both)       (both)       (both)       4 (both)       5 (both)       (both)       and       1 (both)   "
},
{
  "id": "proj-end-asymptotes-4",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-end-asymptotes-4",
  "type": "Exercise Group",
  "number": "1.4.49",
  "title": "Horizontal and Vertical Asymptotes (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Horizontal and Vertical Asymptotes ( )   Find the horizontal and vertical asymptotes of each function, if any.       , no vertical asymptotes       ;       None       , no vertical asymptotes       ; and       No horizontal asymptote;       No horizontal asymptote;       ; and       ;       ;       ; and       None       ; and       ; and       ; , , and       ; and       ; and       No horizontal asymptote; and   "
},
{
  "id": "proj-adv-piecewise-1",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-adv-piecewise-1",
  "type": "Exercise Group",
  "number": "1.4.50",
  "title": "A Piecewise Function.",
  "body": " A Piecewise Function   Consider the function, Find each value.                           "
},
{
  "id": "proj-adv-piecewise-2",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-adv-piecewise-2",
  "type": "Exercise Group",
  "number": "1.4.51",
  "title": "Another Piecewise Function.",
  "body": " Another Piecewise Function   Consider the function, Find each value.                           "
},
{
  "id": "proj-adv-evaluate",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-adv-evaluate",
  "type": "Exercise Group",
  "number": "1.4.52",
  "title": "Trickier Limits at Infinity.",
  "body": " Trickier Limits at Infinity   Evaluate each limit.                           "
},
{
  "id": "proj-adv-both",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-adv-both",
  "type": "Exercise Group",
  "number": "1.4.53",
  "title": "Factored Polynomials.",
  "body": " Factored Polynomials   For each function, find and .       (both)       and       and       and   "
},
{
  "id": "proj-adv-ha",
  "level": "2",
  "url": "sec-limits-at-infinity.html#proj-adv-ha",
  "type": "Exercise Group",
  "number": "1.4.54",
  "title": "Factored Rational Functions.",
  "body": " Factored Rational Functions   Find the horizontal asymptote of each function, if any.               "
},
{
  "id": "exer-adv-unknown-power",
  "level": "2",
  "url": "sec-limits-at-infinity.html#exer-adv-unknown-power",
  "type": "Checkpoint",
  "number": "1.4.55",
  "title": "An Unknown Power.",
  "body": " An Unknown Power   Let , where is a whole number. For which values of is the horizontal asymptote ?    "
},
{
  "id": "exer-adv-cubic",
  "level": "2",
  "url": "sec-limits-at-infinity.html#exer-adv-cubic",
  "type": "Checkpoint",
  "number": "1.4.56",
  "title": "A Cubic Denominator.",
  "body": " A Cubic Denominator   Find the horizontal and vertical asymptotes of .   is a zero of the denominator  ; , , and  "
},
{
  "id": "exer-adv-crossing",
  "level": "2",
  "url": "sec-limits-at-infinity.html#exer-adv-crossing",
  "type": "Checkpoint",
  "number": "1.4.57",
  "title": "Crossing the Horizontal Asymptote.",
  "body": " Crossing the Horizontal Asymptote   Find the point where the graph of crosses its horizontal asymptote.   Find the horizontal asymptote first, then set equal to it   "
},
{
  "id": "sec-the-derivative-function",
  "level": "1",
  "url": "sec-the-derivative-function.html",
  "type": "Section",
  "number": "2.1",
  "title": "The Derivative Function",
  "body": " The Derivative Function   Recall that previously, we found the instantaneous rate of change of a function, which is the slope of the tangent line to the graph of the function, using a limit of the form,   This limit is very important in calculus, so it is given a name and a concise notation, called the derivative .   Derivative at a Point   The derivative of at , denoted by (read as prime of ), is given by,      Derivative at a Specific Point  Find the derivative of at .   Therefore, .   If we want to find the slope of the tangent line at many different values of , then this way of using the definition for each value of is not very efficient.  Instead, we can calculate the derivative at an arbitrary value of , which will give us a formula for the slope of the tangent at any value of .   Squaring Function  Find the derivative of at an arbitrary value of . To do this, instead of plugging in a specific value for , we will just leave it as ,   Therefore, . This means that the slope of the tangent line to the graph of at any value of is . For example, at , the slope of the tangent line is , which is what we found in the previous example.  This allows us to create a table of values for the slope of the tangent line at different values of ,                            This gives the slope at each of these values of . This means that the derivative is itself a function, which takes in a value of , and outputs the slope of the tangent line at that value of . Here is a graph: Graph of and its derivative . At each value of , the slope of the tangent line to the graph of is given by the -value of .   In general, the derivative of a function is not just a number, but is itself a function.    The Derivative as a Function   Derivative Function   Let be a function. The derivative of , denoted by , is another function, defined by,    The derivative is read as prime and as prime of .  The action of finding the derivative of a function is often called taking the derivative or differentiating .      Reciprocal Function  Consider the derivative of ,   To simplify this difference quotient, we first simplify the complex fraction, by clearing denominators, by multiplying numerator and denominator by ,   Therefore, . Observe the relationship between and its derivative: Graph of and its derivative . Notice that:   The slope of the tangent of is negative for all values of , which corresponds to the derivative being negative (or, ).  As gets larger, the slope of the tangent line gets closer to , which corresponds to the derivative getting closer to (or, as ).     Square Root Function  Consider the derivative of ,   Then, the goal is to cancel the factor of in the denominator. It turns out that the correct next algebraic step is a technique called rationalizing the numerator . You may recall rationalizing the denominator, which involves multiplying numerator and denominator in order to eliminate a square root in the denominator. Here, we can use a similar technique with the goal of removing the square roots in the numerator. In this case, we multiply by the conjugate of the numerator, which is ,   Observe the relationship between and its derivative: Desmos .   The slope of starts out large and positive, and then as increases, the slope becomes smaller but still positive.  This corresponds to the derivative being positive for all , and getting closer to 0 as gets larger (or, as ).      Derivative Using Limit Definition   Derivative at a Specific Value  For each function, find the value of the derivative for the given value of .        Derivatives of Polynomial Functions  Find the derivative of each function, using the limit definition of the derivative.           Derivatives of Rational Functions  Find the derivative of each function, using the limit definition of the derivative.       Derivatives of Square Root Functions  Find the derivative of each function, using the limit definition of the derivative.        Tangent Line from Given Values  Find the equation of the tangent line of at , given that and .  or    Finding Derivative from Tangent Line Equation  Suppose that the tangent line to at has equation . Find and .  and    Derivative of  For the function , show that exists. What is the value?      Advanced Examples   Tangent Lines Through an External Point  Determine the equations of both lines that are tangent to the graph of and pass through the point .  and    Continuous but Not Differentiable  Give an example of a function that is continuous on but is not differentiable at .     Tangent Parallel to a Line  At what point on the graph of is the tangent parallel to ?     Evaluating a Limit Using Derivative Information  If and , find .     "
},
{
  "id": "sec-the-derivative-function-2-3",
  "level": "2",
  "url": "sec-the-derivative-function.html#sec-the-derivative-function-2-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "derivative "
},
{
  "id": "def-derivative-at-a",
  "level": "2",
  "url": "sec-the-derivative-function.html#def-derivative-at-a",
  "type": "Definition",
  "number": "2.1.1",
  "title": "Derivative at a Point.",
  "body": " Derivative at a Point   The derivative of at , denoted by (read as prime of ), is given by,    "
},
{
  "id": "sec-the-derivative-function-2-5",
  "level": "2",
  "url": "sec-the-derivative-function.html#sec-the-derivative-function-2-5",
  "type": "Example",
  "number": "2.1.2",
  "title": "Derivative at a Specific Point.",
  "body": " Derivative at a Specific Point  Find the derivative of at .   Therefore, .  "
},
{
  "id": "sec-the-derivative-function-2-8",
  "level": "2",
  "url": "sec-the-derivative-function.html#sec-the-derivative-function-2-8",
  "type": "Example",
  "number": "2.1.3",
  "title": "Squaring Function.",
  "body": " Squaring Function  Find the derivative of at an arbitrary value of . To do this, instead of plugging in a specific value for , we will just leave it as ,   Therefore, . This means that the slope of the tangent line to the graph of at any value of is . For example, at , the slope of the tangent line is , which is what we found in the previous example.  This allows us to create a table of values for the slope of the tangent line at different values of ,                            This gives the slope at each of these values of . This means that the derivative is itself a function, which takes in a value of , and outputs the slope of the tangent line at that value of . Here is a graph: Graph of and its derivative . At each value of , the slope of the tangent line to the graph of is given by the -value of .  "
},
{
  "id": "def-derivative-function",
  "level": "2",
  "url": "sec-the-derivative-function.html#def-derivative-function",
  "type": "Definition",
  "number": "2.1.4",
  "title": "Derivative Function.",
  "body": " Derivative Function   Let be a function. The derivative of , denoted by , is another function, defined by,    The derivative is read as prime and as prime of .  The action of finding the derivative of a function is often called taking the derivative or differentiating .    "
},
{
  "id": "subsec-derivative-as-function-3",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-as-function-3",
  "type": "Example",
  "number": "2.1.5",
  "title": "Reciprocal Function.",
  "body": " Reciprocal Function  Consider the derivative of ,   To simplify this difference quotient, we first simplify the complex fraction, by clearing denominators, by multiplying numerator and denominator by ,   Therefore, . Observe the relationship between and its derivative: Graph of and its derivative . Notice that:   The slope of the tangent of is negative for all values of , which corresponds to the derivative being negative (or, ).  As gets larger, the slope of the tangent line gets closer to , which corresponds to the derivative getting closer to (or, as ).   "
},
{
  "id": "subsec-derivative-as-function-4",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-as-function-4",
  "type": "Example",
  "number": "2.1.6",
  "title": "Square Root Function.",
  "body": " Square Root Function  Consider the derivative of ,   Then, the goal is to cancel the factor of in the denominator. It turns out that the correct next algebraic step is a technique called rationalizing the numerator . You may recall rationalizing the denominator, which involves multiplying numerator and denominator in order to eliminate a square root in the denominator. Here, we can use a similar technique with the goal of removing the square roots in the numerator. In this case, we multiply by the conjugate of the numerator, which is ,   Observe the relationship between and its derivative: Desmos .   The slope of starts out large and positive, and then as increases, the slope becomes smaller but still positive.  This corresponds to the derivative being positive for all , and getting closer to 0 as gets larger (or, as ).   "
},
{
  "id": "subsec-derivative-limit-definition-2",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-limit-definition-2",
  "type": "Exercise Group",
  "number": "2.1.7",
  "title": "Derivative at a Specific Value.",
  "body": " Derivative at a Specific Value  For each function, find the value of the derivative for the given value of .      "
},
{
  "id": "subsec-derivative-limit-definition-3",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-limit-definition-3",
  "type": "Exercise Group",
  "number": "2.1.8",
  "title": "Derivatives of Polynomial Functions.",
  "body": " Derivatives of Polynomial Functions  Find the derivative of each function, using the limit definition of the derivative.         "
},
{
  "id": "subsec-derivative-limit-definition-4",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-limit-definition-4",
  "type": "Exercise Group",
  "number": "2.1.9",
  "title": "Derivatives of Rational Functions.",
  "body": " Derivatives of Rational Functions  Find the derivative of each function, using the limit definition of the derivative.     "
},
{
  "id": "subsec-derivative-limit-definition-5",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-limit-definition-5",
  "type": "Exercise Group",
  "number": "2.1.10",
  "title": "Derivatives of Square Root Functions.",
  "body": " Derivatives of Square Root Functions  Find the derivative of each function, using the limit definition of the derivative.      "
},
{
  "id": "subsec-derivative-limit-definition-6",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-limit-definition-6",
  "type": "Checkpoint",
  "number": "2.1.11",
  "title": "Tangent Line from Given Values.",
  "body": " Tangent Line from Given Values  Find the equation of the tangent line of at , given that and .  or  "
},
{
  "id": "subsec-derivative-limit-definition-7",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-limit-definition-7",
  "type": "Checkpoint",
  "number": "2.1.12",
  "title": "Finding Derivative from Tangent Line Equation.",
  "body": " Finding Derivative from Tangent Line Equation  Suppose that the tangent line to at has equation . Find and .  and  "
},
{
  "id": "subsec-derivative-limit-definition-8",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-derivative-limit-definition-8",
  "type": "Checkpoint",
  "number": "2.1.13",
  "title": "Derivative of <span class=\"process-math\">\\(x|x|\\)<\/span>.",
  "body": " Derivative of  For the function , show that exists. What is the value?   "
},
{
  "id": "subsec-advanced-derivative-examples-2",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-advanced-derivative-examples-2",
  "type": "Checkpoint",
  "number": "2.1.14",
  "title": "Tangent Lines Through an External Point.",
  "body": " Tangent Lines Through an External Point  Determine the equations of both lines that are tangent to the graph of and pass through the point .  and  "
},
{
  "id": "subsec-advanced-derivative-examples-3",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-advanced-derivative-examples-3",
  "type": "Checkpoint",
  "number": "2.1.15",
  "title": "Continuous but Not Differentiable.",
  "body": " Continuous but Not Differentiable  Give an example of a function that is continuous on but is not differentiable at .   "
},
{
  "id": "subsec-advanced-derivative-examples-4",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-advanced-derivative-examples-4",
  "type": "Checkpoint",
  "number": "2.1.16",
  "title": "Tangent Parallel to a Line.",
  "body": " Tangent Parallel to a Line  At what point on the graph of is the tangent parallel to ?   "
},
{
  "id": "subsec-advanced-derivative-examples-5",
  "level": "2",
  "url": "sec-the-derivative-function.html#subsec-advanced-derivative-examples-5",
  "type": "Checkpoint",
  "number": "2.1.17",
  "title": "Evaluating a Limit Using Derivative Information.",
  "body": " Evaluating a Limit Using Derivative Information  If and , find .   "
},
{
  "id": "sec-basic-derivative-rules",
  "level": "1",
  "url": "sec-basic-derivative-rules.html",
  "type": "Section",
  "number": "2.2",
  "title": "Basic Derivative Rules",
  "body": " Basic Derivative Rules   Calculating derivatives using the limit definition is often tedious and sometimes difficult, especially for more complicated functions. It turns out, there are various patterns and shortcut rules for computing derivatives of various functions, i.e. differentiation rules ,   Rules to differentiate specific types of functions, that you have learned about in pre-calculus.  Also, rules to differentiate various types of combinations of those functions.    This could be called systematic differentiation . Combining all of these rules will allow us to compute derivatives of every type of function that is covered in pre-calculus.    Derivative of Constant and a Line  Perhaps the most basic function is a constant function.   Constant Function  Consider the function . This is a constant function, because it always outputs the same value, no matter what the input is. In particular, it always outputs the value 3. Graph of . Its graph is a horizontal line at , which has slope 0, so we would expect that its derivative would be always 0. Indeed,    In general, for a constant function, of the form (where is some number), its derivative is 0, because its graph is a horizontal line, which has slope 0.      Derivative of a Constant Is Zero   If where is some number, then . In other words,     Using the definition of the derivative, we have,     In short,   A slightly more complicated situation is the case of a line.   Linear Function  Consider the function . This is a linear function, because its graph is a line. Graph of . This line has a slope of 2, so we would expect that its derivative would be always 2.   In general, a line has a constant slope, so its derivative is the slope of the line.    Derivatives of Constants and Lines  Find the derivative of each function.           Derivative of Power Functions (The Power Rule)  The next basic type of function we will consider are power functions, where the variable is raised to a constant number.   Discovering the Power Rule Pattern  You may recall from a previous section the following derivatives of , , , and . If not, these can be derived from the limit definition of the derivative. They are,   Observe the pattern for the derivative of these powers of . The derivative has:   A coefficient in the front, which is the exponent of .  The variable raised to an exponent that is one less than what it was before.   This applies to even the first example , as has an exponent of 1, so the pattern says the derivative should be (recall: for any ).  It turns out that this rule holds in general, for any whole number (like 1, 2, 3, etc.), but in fact, for any number.    Power Rule for Derivatives   If for some number , then . In other words,     In other words, to differentiate a function that is some power of the variable ,   Bring down the exponent into the front and multiply it.  Subtract 1 from the exponent.    Basic Power Rule Practice  Find the derivative of each function.       For the reciprocal function , you may recall its derivative is . This also follows the power rule, because .     Negative Exponent Practice  Differentiate each function.     , where is a constant     Derivative of a Constant Multiple  Next, it turns out that if we have a constant multiplied by a function, then that number can be kept in the front, and we can just differentiate the function as normal.   Constant Multiple Practice  Differentiate.             This is formalized by the constant multiple rule.   Constant Multiple Rule   The derivative of a constant multiplied by a function is that constant multiplied by the derivative of the function.       Derivative of Sums and Differences   Differentiating Term by Term  Consider the derivative of . This function has 3 terms ( , , and ). It turns out, if a function has multiple terms (multiple things added or subtracted together), we can find the derivative of each term separately. The derivative of is , the derivative of is 5, and the derivative of is 0. So, the derivative of is .   In general, to differentiate a function with multiple terms,   Differentiate each term individually (term-by-term).  For any coefficients (numbers multiplied in the front), keep them in the front (they come along for the ride ).   These two intuitive rules are formalized by the sum rule and difference rule.   Sum\/Difference Rule   The derivative of a sum or difference is the sum or difference of the derivatives.        The sum or difference rule also applies to any number of functions, not just 2 functions. In other words,   This basically means that derivatives can be determined term-by-term.    Derivative of Polynomial Functions  We can now differentiate any polynomial function, using the previous rules.   Differentiating Polynomials  Differentiate each function.         Expand first.     Derivatives with Rational Exponents and Radical Functions  The power rule can also be used to differentiate functions with rational exponents (i.e. exponents which are fractions), and in general any term that can be represented as a power of the variable .   Recall that,   , , and in general, .  .     Differentiating the Square Root  For the square root function , you may recall its derivative is . This also follows the power rule, because ,    In general, if your derivative has negative exponents, it is good practice to rewrite the final answer with positive exponents.   Rational Exponents and Radicals  Differentiate each function.        The same power rule applies: bring down the exponent, and subtract 1.           Practice: Differentiate   Positive Integer Exponents  Differentiate each function.                 Negative Exponents  Differentiate each function.       Fractional Exponents and Radicals  Differentiate each function.              Evaluating the Derivative  Determine for the given function at the given value of .  ,  ,    Slope of the Tangent  Determine the slope of the tangent to each curve at the given point.  ,  ,  ,  ,  ,  ,  ,  ,     Practice: Tangent Lines   Tangent Line Equations  Find an equation of the tangent line to each function at the given point.  at or  at the point or  at or  at or  ,  ,  ,  ,  at  at  at  at  at  at    Horizontal Tangent Lines  Find all points on the graph where the tangent line is horizontal.  and  , ,  and     Simplifying Before Using Basic Rules  Sometimes, you need to rewrite the function first before you can use the basic rules. In particular, write it as a sum of multiple terms.   Expand Then Differentiate  Differentiate each function.            Divide Then Differentiate  Differentiate each function.            ,       Mixed Simplification  Differentiate each function.           Abstract Functions  Differentiate each function.         Examples   Parabola Slope  At what point on the parabola is the slope of the tangent line equal to 24?     Parallel Tangent on Hyperbola  Find all points on the graph of where the tangent line is parallel to the line .  and    Parallel Tangent on Quartic  Find all points on the graph of where the tangent line is parallel to the line .     Parallel Tangent on Cube Root  Find all points on the graph of where the tangent line is parallel to the line .  and    Parallel Tangent on Parabola  Find all points on the graph of where the tangent line is parallel to the line .     Parallel Tangent on Cubic  Find all points on the graph of where the tangent line is parallel to the line .  and    Parallel Tangent on Power Function  Find the point on the curve where the tangent line is parallel to the line .     No Tangent with Given Slope  Show that the curve has no tangent lines with slope 3.  Solve .  The equation becomes , which has no real solution.    Normal Line  Determine the equation of the normal to the graph of at . (A normal line is perpendicular to the tangent line at the point of tangency.)  The tangent slope is 18, so the normal slope is and the normal line is .    Same Slope?  Do the functions and ever have the same slope? If so, where?  No, they never have the same slope (there is no real solution).    Perpendicular Tangents  Show that the tangent lines to at and are perpendicular.  The slopes of the tangent lines are and , and since , the tangent lines are perpendicular.    Point Where Slope Equals 5  Determine the point on the parabola where the slope of the tangent is 5.     Points Where Slope Equals 12  Determine the coordinates of the points on the graph of at which the slope of the tangent is 12.  and    Two Tangents with Given Slope  Show that there are two tangents to the curve that have a slope of 6.  The tangency points occur at and , giving tangent lines and .    Find the Constant  Determine the value of , given that the line is tangent to the graph of at .     Slope Locations on Parabola   Let .   Find the values of for which the slope of the curve is 0.  Find the values of for which the slope of the curve is 2.    Slope Locations on Cubic   Let .   Find the values of for which the slope of the curve is 0.  Find the values of for which the slope of the curve is 21.    Tangent Slope Conditions   Let .   Find all points on the graph of at which the tangent line is horizontal. and  Find all points on the graph of at which the tangent line has slope 60. and    Tangent Slope Conditions, Radical Function   Let .   Find all points on the graph of at which the tangent line is horizontal.  Find all points on the graph of at which the tangent line has slope .    Find the Parabola  Find the parabola with equation whose tangent line at has equation .  Use and .     Find Constants for Tangent  For what values of and is the line tangent to the parabola when ?  Match the slope and the point at .  and    Find p and q  The graph of has a horizontal tangent line at the point . Find the values of and .  Use and .  and    Find a and b for Tangent  Determine the values of and such that the line is tangent to the graph of at the point where .  Use and .  and    Tangent at Origin, Second Intersection  Find an equation for the line that is tangent to the curve at the origin. Use and evaluate at .  The tangent line from part (a) intersects the curve at another point. Find the coordinates of this point. Solve .     Examples: Tangent Lines at an Arbitrary Point   Tangent Through External Point  Find the equation of the tangent line(s) to that passes through the point .  Find the tangent line at an arbitrary point (say, ), and then find the value of such that the tangent line passes through .  and    Tangent Through External Point II  Find the equation of the tangent line(s) to that passes through the point .  and    Tangent Through Point on Hyperbola  The tangent at point on the curve passes through . Find the coordinates of .     Tangent Lines Through External Point, Parabola  Find the equations of both lines that pass through the point and are tangent to the parabola .  and    Tangent Lines Through Origin  Find the equations of both lines that pass through the origin and are tangent to the parabola .  and    Tangent with Given Slope  Find the equation of the line tangent to the curve that has slope 2.  The tangent at has slope , which must equal 2.     Tangent Intersection Points  Find the -coordinates of the points on the curve where the tangents from the point intersect the curve.  The tangent at has equation , and it must pass through .  and    Tangents to Parabola Through Given Points  Determine the equations of the tangents to the curve that pass through the following points.  Point and  Point and    Tangent Through Point, Parabola  Find the coordinates of the points on the parabola where its tangent line passes through the point .  The tangent to at is , and it must pass through .  The points are and .    Lines Through Point Tangent to Parabola  Find equations of both lines through the point that are tangent to the parabola . The tangent at has equation , and it must pass through . and  Show that there is no line through the point that is tangent to the parabola. Use and require it to pass through , then check whether is real. No tangent line exists.    Y-Intercept of Tangent  Let be the -intercept of the tangent line to the graph of passing through the point . Find the value of .  The tangent at is , and it must pass through .  or    Points with Tangent Through Given Point  Find all points on the graph of with tangent lines passing through the point .  and     Practice: Advanced   Steeper Tangent  Find all values of such that the tangent line to the graph of is steeper than the tangent line of .  leads to a quadratic inequality .  , or the interval    Y-Intercept from X-Intercept  A tangent line to the graph of has an -intercept of . Find the -intercept of this tangent line.  The tangent at has equation , so its -intercept is .  The -intercept is 3.    Find c: Line Tangent to Radical Curve  Find the value of such that the line is tangent to the curve .  At the tangency point , solve and .     Find c: Line Tangent to Parabola  What is the value of such that the line is tangent to the parabola ?  At the tangency point , solve and .     Tangent at Point, Second Intersection  Find an equation for the line that is tangent to the curve at the point . Use and .  The tangent line from part (a) intersects the curve at another point. Find the coordinates of this point. Solve .    Abstract Function Differentiation  Differentiate each function.      Simplify Then Differentiate  Differentiate each function.    , where is a positive constant  , where is a constant    Given Function Values  Given that , , , and , find .  .     Point on Curve with Given Tangent  Find the point on the curve that has a tangent line with equation .  Compare the slope of the line with the derivative of the curve, then check that the point lies on both graphs.  The line is , so its slope is 4. For the curve, . Setting gives . Then , and the line also gives . So the line is tangent to the curve at .    Tangent Lines Using Known Values  Suppose and . Let and .  Find an equation of the line tangent to at .  Find an equation of the line tangent to at .    Tangent Lines from Known Tangent Lines  Suppose the line tangent to the graph of at is and the line tangent to the graph of at has slope 3 and passes through . Find an equation of the line tangent to the following curves at .       Determine Constants b and c  Determine the constants and such that the line tangent to at is .  The tangent line at has slope and passes through the point . So, we require and .  ,    Find a Cubic Function  Find a cubic function whose graph has horizontal tangents at the points and .  Use , , and , .     Find a Parabola from Slope Conditions  Find a parabola with equation that has slope 4 at , slope at , and passes through the point .  Use with and , then use .     Find a,b,c,d from Tangent Conditions  Suppose the curve has a tangent line when with equation and a tangent line when with equation . Find the values of .  Use , , , and .  , , ,    Tangent to Line at Origin  The curve passes through the point and is tangent to the line at the origin. Find .  , ,    Quadratic with Horizontal Tangent  Determine a quadratic function if its graph passes through the point and it has a horizontal tangent at .  Use , , and .     Common Tangent of Two Curves  The curves and have a common tangent line at the point . Find .  Use , , and .  , ,     Disguised Derivative Examples   Limits as Disguised Derivatives  Evaluate each limit by first converting it to a derivative at a particular -value.  This is the definition of .  This is the definition of .    "
},
{
  "id": "sec-basic-derivative-rules-2-1",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#sec-basic-derivative-rules-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differentiation rules "
},
{
  "id": "sec-basic-derivative-rules-2-4",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#sec-basic-derivative-rules-2-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "systematic differentiation "
},
{
  "id": "subsec-derivative-constant-line-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-derivative-constant-line-3",
  "type": "Example",
  "number": "2.2.1",
  "title": "Constant Function.",
  "body": " Constant Function  Consider the function . This is a constant function, because it always outputs the same value, no matter what the input is. In particular, it always outputs the value 3. Graph of . Its graph is a horizontal line at , which has slope 0, so we would expect that its derivative would be always 0. Indeed,   "
},
{
  "id": "subsec-derivative-constant-line-6",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-derivative-constant-line-6",
  "type": "Theorem",
  "number": "2.2.2",
  "title": "Derivative of a Constant Is Zero.",
  "body": " Derivative of a Constant Is Zero   If where is some number, then . In other words,     Using the definition of the derivative, we have,    "
},
{
  "id": "subsec-derivative-constant-line-10",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-derivative-constant-line-10",
  "type": "Example",
  "number": "2.2.3",
  "title": "Linear Function.",
  "body": " Linear Function  Consider the function . This is a linear function, because its graph is a line. Graph of . This line has a slope of 2, so we would expect that its derivative would be always 2.  "
},
{
  "id": "subsec-derivative-constant-line-13",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-derivative-constant-line-13",
  "type": "Exercise Group",
  "number": "2.2.4",
  "title": "Derivatives of Constants and Lines.",
  "body": " Derivatives of Constants and Lines  Find the derivative of each function.        "
},
{
  "id": "subsec-power-rule-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-power-rule-3",
  "type": "Example",
  "number": "2.2.5",
  "title": "Discovering the Power Rule Pattern.",
  "body": " Discovering the Power Rule Pattern  You may recall from a previous section the following derivatives of , , , and . If not, these can be derived from the limit definition of the derivative. They are,   Observe the pattern for the derivative of these powers of . The derivative has:   A coefficient in the front, which is the exponent of .  The variable raised to an exponent that is one less than what it was before.   This applies to even the first example , as has an exponent of 1, so the pattern says the derivative should be (recall: for any ).  It turns out that this rule holds in general, for any whole number (like 1, 2, 3, etc.), but in fact, for any number.  "
},
{
  "id": "thm-power-rule",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#thm-power-rule",
  "type": "Theorem",
  "number": "2.2.6",
  "title": "Power Rule for Derivatives.",
  "body": " Power Rule for Derivatives   If for some number , then . In other words,    "
},
{
  "id": "subsec-power-rule-7",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-power-rule-7",
  "type": "Exercise Group",
  "number": "2.2.7",
  "title": "Basic Power Rule Practice.",
  "body": " Basic Power Rule Practice  Find the derivative of each function.     "
},
{
  "id": "subsec-power-rule-8",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-power-rule-8",
  "type": "Remark",
  "number": "2.2.8",
  "title": "",
  "body": " For the reciprocal function , you may recall its derivative is . This also follows the power rule, because .   "
},
{
  "id": "subsec-power-rule-9",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-power-rule-9",
  "type": "Exercise Group",
  "number": "2.2.9",
  "title": "Negative Exponent Practice.",
  "body": " Negative Exponent Practice  Differentiate each function.     , where is a constant  "
},
{
  "id": "subsec-constant-multiple-rule-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-constant-multiple-rule-3",
  "type": "Exercise Group",
  "number": "2.2.10",
  "title": "Constant Multiple Practice.",
  "body": " Constant Multiple Practice  Differentiate.            "
},
{
  "id": "thm-constant-multiple-rule",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#thm-constant-multiple-rule",
  "type": "Theorem",
  "number": "2.2.11",
  "title": "Constant Multiple Rule.",
  "body": " Constant Multiple Rule   The derivative of a constant multiplied by a function is that constant multiplied by the derivative of the function.    "
},
{
  "id": "subsec-sum-difference-rule-2",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-sum-difference-rule-2",
  "type": "Example",
  "number": "2.2.12",
  "title": "Differentiating Term by Term.",
  "body": " Differentiating Term by Term  Consider the derivative of . This function has 3 terms ( , , and ). It turns out, if a function has multiple terms (multiple things added or subtracted together), we can find the derivative of each term separately. The derivative of is , the derivative of is 5, and the derivative of is 0. So, the derivative of is .  "
},
{
  "id": "subsec-sum-difference-rule-6",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-sum-difference-rule-6",
  "type": "Theorem",
  "number": "2.2.13",
  "title": "Sum\/Difference Rule.",
  "body": " Sum\/Difference Rule   The derivative of a sum or difference is the sum or difference of the derivatives.       "
},
{
  "id": "subsec-derivative-polynomials-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-derivative-polynomials-3",
  "type": "Exercise Group",
  "number": "2.2.14",
  "title": "Differentiating Polynomials.",
  "body": " Differentiating Polynomials  Differentiate each function.         Expand first.  "
},
{
  "id": "subsec-rational-exponents-radicals-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-rational-exponents-radicals-3",
  "type": "Remark",
  "number": "2.2.15",
  "title": "",
  "body": " Recall that,   , , and in general, .  .   "
},
{
  "id": "subsec-rational-exponents-radicals-4",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-rational-exponents-radicals-4",
  "type": "Example",
  "number": "2.2.16",
  "title": "Differentiating the Square Root.",
  "body": " Differentiating the Square Root  For the square root function , you may recall its derivative is . This also follows the power rule, because ,   "
},
{
  "id": "subsec-rational-exponents-radicals-6",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-rational-exponents-radicals-6",
  "type": "Exercise Group",
  "number": "2.2.17",
  "title": "Rational Exponents and Radicals.",
  "body": " Rational Exponents and Radicals  Differentiate each function.        The same power rule applies: bring down the exponent, and subtract 1.        "
},
{
  "id": "subsec-practice-differentiate-2",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-differentiate-2",
  "type": "Exercise Group",
  "number": "2.2.18",
  "title": "Positive Integer Exponents.",
  "body": " Positive Integer Exponents  Differentiate each function.               "
},
{
  "id": "subsec-practice-differentiate-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-differentiate-3",
  "type": "Exercise Group",
  "number": "2.2.19",
  "title": "Negative Exponents.",
  "body": " Negative Exponents  Differentiate each function.     "
},
{
  "id": "subsec-practice-differentiate-4",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-differentiate-4",
  "type": "Exercise Group",
  "number": "2.2.20",
  "title": "Fractional Exponents and Radicals.",
  "body": " Fractional Exponents and Radicals  Differentiate each function.            "
},
{
  "id": "subsec-practice-differentiate-5",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-differentiate-5",
  "type": "Exercise Group",
  "number": "2.2.21",
  "title": "Evaluating the Derivative.",
  "body": " Evaluating the Derivative  Determine for the given function at the given value of .  ,  ,  "
},
{
  "id": "subsec-practice-differentiate-6",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-differentiate-6",
  "type": "Exercise Group",
  "number": "2.2.22",
  "title": "Slope of the Tangent.",
  "body": " Slope of the Tangent  Determine the slope of the tangent to each curve at the given point.  ,  ,  ,  ,  ,  ,  ,  ,  "
},
{
  "id": "subsec-practice-tangent-lines-2",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-tangent-lines-2",
  "type": "Exercise Group",
  "number": "2.2.23",
  "title": "Tangent Line Equations.",
  "body": " Tangent Line Equations  Find an equation of the tangent line to each function at the given point.  at or  at the point or  at or  at or  ,  ,  ,  ,  at  at  at  at  at  at  "
},
{
  "id": "subsec-practice-tangent-lines-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-tangent-lines-3",
  "type": "Exercise Group",
  "number": "2.2.24",
  "title": "Horizontal Tangent Lines.",
  "body": " Horizontal Tangent Lines  Find all points on the graph where the tangent line is horizontal.  and  , ,  and  "
},
{
  "id": "subsec-simplify-before-differentiating-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-simplify-before-differentiating-3",
  "type": "Exercise Group",
  "number": "2.2.25",
  "title": "Expand Then Differentiate.",
  "body": " Expand Then Differentiate  Differentiate each function.          "
},
{
  "id": "subsec-simplify-before-differentiating-4",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-simplify-before-differentiating-4",
  "type": "Exercise Group",
  "number": "2.2.26",
  "title": "Divide Then Differentiate.",
  "body": " Divide Then Differentiate  Differentiate each function.            ,     "
},
{
  "id": "subsec-simplify-before-differentiating-5",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-simplify-before-differentiating-5",
  "type": "Exercise Group",
  "number": "2.2.27",
  "title": "Mixed Simplification.",
  "body": " Mixed Simplification  Differentiate each function.         "
},
{
  "id": "subsec-simplify-before-differentiating-6",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-simplify-before-differentiating-6",
  "type": "Exercise Group",
  "number": "2.2.28",
  "title": "Abstract Functions.",
  "body": " Abstract Functions  Differentiate each function.      "
},
{
  "id": "subsec-examples-tangent-lines-2",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-2",
  "type": "Checkpoint",
  "number": "2.2.29",
  "title": "Parabola Slope.",
  "body": " Parabola Slope  At what point on the parabola is the slope of the tangent line equal to 24?   "
},
{
  "id": "subsec-examples-tangent-lines-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-3",
  "type": "Checkpoint",
  "number": "2.2.30",
  "title": "Parallel Tangent on Hyperbola.",
  "body": " Parallel Tangent on Hyperbola  Find all points on the graph of where the tangent line is parallel to the line .  and  "
},
{
  "id": "subsec-examples-tangent-lines-4",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-4",
  "type": "Checkpoint",
  "number": "2.2.31",
  "title": "Parallel Tangent on Quartic.",
  "body": " Parallel Tangent on Quartic  Find all points on the graph of where the tangent line is parallel to the line .   "
},
{
  "id": "subsec-examples-tangent-lines-5",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-5",
  "type": "Checkpoint",
  "number": "2.2.32",
  "title": "Parallel Tangent on Cube Root.",
  "body": " Parallel Tangent on Cube Root  Find all points on the graph of where the tangent line is parallel to the line .  and  "
},
{
  "id": "subsec-examples-tangent-lines-6",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-6",
  "type": "Checkpoint",
  "number": "2.2.33",
  "title": "Parallel Tangent on Parabola.",
  "body": " Parallel Tangent on Parabola  Find all points on the graph of where the tangent line is parallel to the line .   "
},
{
  "id": "subsec-examples-tangent-lines-7",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-7",
  "type": "Checkpoint",
  "number": "2.2.34",
  "title": "Parallel Tangent on Cubic.",
  "body": " Parallel Tangent on Cubic  Find all points on the graph of where the tangent line is parallel to the line .  and  "
},
{
  "id": "subsec-examples-tangent-lines-8",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-8",
  "type": "Checkpoint",
  "number": "2.2.35",
  "title": "Parallel Tangent on Power Function.",
  "body": " Parallel Tangent on Power Function  Find the point on the curve where the tangent line is parallel to the line .   "
},
{
  "id": "subsec-examples-tangent-lines-9",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-9",
  "type": "Checkpoint",
  "number": "2.2.36",
  "title": "No Tangent with Given Slope.",
  "body": " No Tangent with Given Slope  Show that the curve has no tangent lines with slope 3.  Solve .  The equation becomes , which has no real solution.  "
},
{
  "id": "subsec-examples-tangent-lines-10",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-10",
  "type": "Checkpoint",
  "number": "2.2.37",
  "title": "Normal Line.",
  "body": " Normal Line  Determine the equation of the normal to the graph of at . (A normal line is perpendicular to the tangent line at the point of tangency.)  The tangent slope is 18, so the normal slope is and the normal line is .  "
},
{
  "id": "subsec-examples-tangent-lines-11",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-11",
  "type": "Checkpoint",
  "number": "2.2.38",
  "title": "Same Slope?",
  "body": " Same Slope?  Do the functions and ever have the same slope? If so, where?  No, they never have the same slope (there is no real solution).  "
},
{
  "id": "subsec-examples-tangent-lines-12",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-12",
  "type": "Checkpoint",
  "number": "2.2.39",
  "title": "Perpendicular Tangents.",
  "body": " Perpendicular Tangents  Show that the tangent lines to at and are perpendicular.  The slopes of the tangent lines are and , and since , the tangent lines are perpendicular.  "
},
{
  "id": "subsec-examples-tangent-lines-13",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-13",
  "type": "Checkpoint",
  "number": "2.2.40",
  "title": "Point Where Slope Equals 5.",
  "body": " Point Where Slope Equals 5  Determine the point on the parabola where the slope of the tangent is 5.   "
},
{
  "id": "subsec-examples-tangent-lines-14",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-14",
  "type": "Checkpoint",
  "number": "2.2.41",
  "title": "Points Where Slope Equals 12.",
  "body": " Points Where Slope Equals 12  Determine the coordinates of the points on the graph of at which the slope of the tangent is 12.  and  "
},
{
  "id": "subsec-examples-tangent-lines-15",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-15",
  "type": "Checkpoint",
  "number": "2.2.42",
  "title": "Two Tangents with Given Slope.",
  "body": " Two Tangents with Given Slope  Show that there are two tangents to the curve that have a slope of 6.  The tangency points occur at and , giving tangent lines and .  "
},
{
  "id": "subsec-examples-tangent-lines-16",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-16",
  "type": "Checkpoint",
  "number": "2.2.43",
  "title": "Find the Constant.",
  "body": " Find the Constant  Determine the value of , given that the line is tangent to the graph of at .   "
},
{
  "id": "subsec-examples-tangent-lines-17",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-17",
  "type": "Checkpoint",
  "number": "2.2.44",
  "title": "Slope Locations on Parabola.",
  "body": " Slope Locations on Parabola   Let .   Find the values of for which the slope of the curve is 0.  Find the values of for which the slope of the curve is 2.  "
},
{
  "id": "subsec-examples-tangent-lines-18",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-18",
  "type": "Checkpoint",
  "number": "2.2.45",
  "title": "Slope Locations on Cubic.",
  "body": " Slope Locations on Cubic   Let .   Find the values of for which the slope of the curve is 0.  Find the values of for which the slope of the curve is 21.  "
},
{
  "id": "subsec-examples-tangent-lines-19",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-19",
  "type": "Checkpoint",
  "number": "2.2.46",
  "title": "Tangent Slope Conditions.",
  "body": " Tangent Slope Conditions   Let .   Find all points on the graph of at which the tangent line is horizontal. and  Find all points on the graph of at which the tangent line has slope 60. and  "
},
{
  "id": "subsec-examples-tangent-lines-20",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-20",
  "type": "Checkpoint",
  "number": "2.2.47",
  "title": "Tangent Slope Conditions, Radical Function.",
  "body": " Tangent Slope Conditions, Radical Function   Let .   Find all points on the graph of at which the tangent line is horizontal.  Find all points on the graph of at which the tangent line has slope .  "
},
{
  "id": "subsec-examples-tangent-lines-21",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-21",
  "type": "Checkpoint",
  "number": "2.2.48",
  "title": "Find the Parabola.",
  "body": " Find the Parabola  Find the parabola with equation whose tangent line at has equation .  Use and .   "
},
{
  "id": "subsec-examples-tangent-lines-22",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-22",
  "type": "Checkpoint",
  "number": "2.2.49",
  "title": "Find Constants for Tangent.",
  "body": " Find Constants for Tangent  For what values of and is the line tangent to the parabola when ?  Match the slope and the point at .  and  "
},
{
  "id": "subsec-examples-tangent-lines-23",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-23",
  "type": "Checkpoint",
  "number": "2.2.50",
  "title": "Find p and q.",
  "body": " Find p and q  The graph of has a horizontal tangent line at the point . Find the values of and .  Use and .  and  "
},
{
  "id": "subsec-examples-tangent-lines-24",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-24",
  "type": "Checkpoint",
  "number": "2.2.51",
  "title": "Find a and b for Tangent.",
  "body": " Find a and b for Tangent  Determine the values of and such that the line is tangent to the graph of at the point where .  Use and .  and  "
},
{
  "id": "subsec-examples-tangent-lines-25",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-tangent-lines-25",
  "type": "Checkpoint",
  "number": "2.2.52",
  "title": "Tangent at Origin, Second Intersection.",
  "body": " Tangent at Origin, Second Intersection  Find an equation for the line that is tangent to the curve at the origin. Use and evaluate at .  The tangent line from part (a) intersects the curve at another point. Find the coordinates of this point. Solve .  "
},
{
  "id": "subsec-examples-arbitrary-point-2",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-2",
  "type": "Checkpoint",
  "number": "2.2.53",
  "title": "Tangent Through External Point.",
  "body": " Tangent Through External Point  Find the equation of the tangent line(s) to that passes through the point .  Find the tangent line at an arbitrary point (say, ), and then find the value of such that the tangent line passes through .  and  "
},
{
  "id": "subsec-examples-arbitrary-point-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-3",
  "type": "Checkpoint",
  "number": "2.2.54",
  "title": "Tangent Through External Point II.",
  "body": " Tangent Through External Point II  Find the equation of the tangent line(s) to that passes through the point .  and  "
},
{
  "id": "subsec-examples-arbitrary-point-4",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-4",
  "type": "Checkpoint",
  "number": "2.2.55",
  "title": "Tangent Through Point on Hyperbola.",
  "body": " Tangent Through Point on Hyperbola  The tangent at point on the curve passes through . Find the coordinates of .   "
},
{
  "id": "subsec-examples-arbitrary-point-5",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-5",
  "type": "Checkpoint",
  "number": "2.2.56",
  "title": "Tangent Lines Through External Point, Parabola.",
  "body": " Tangent Lines Through External Point, Parabola  Find the equations of both lines that pass through the point and are tangent to the parabola .  and  "
},
{
  "id": "subsec-examples-arbitrary-point-6",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-6",
  "type": "Checkpoint",
  "number": "2.2.57",
  "title": "Tangent Lines Through Origin.",
  "body": " Tangent Lines Through Origin  Find the equations of both lines that pass through the origin and are tangent to the parabola .  and  "
},
{
  "id": "subsec-examples-arbitrary-point-7",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-7",
  "type": "Checkpoint",
  "number": "2.2.58",
  "title": "Tangent with Given Slope.",
  "body": " Tangent with Given Slope  Find the equation of the line tangent to the curve that has slope 2.  The tangent at has slope , which must equal 2.   "
},
{
  "id": "subsec-examples-arbitrary-point-8",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-8",
  "type": "Checkpoint",
  "number": "2.2.59",
  "title": "Tangent Intersection Points.",
  "body": " Tangent Intersection Points  Find the -coordinates of the points on the curve where the tangents from the point intersect the curve.  The tangent at has equation , and it must pass through .  and  "
},
{
  "id": "subsec-examples-arbitrary-point-9",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-9",
  "type": "Checkpoint",
  "number": "2.2.60",
  "title": "Tangents to Parabola Through Given Points.",
  "body": " Tangents to Parabola Through Given Points  Determine the equations of the tangents to the curve that pass through the following points.  Point and  Point and  "
},
{
  "id": "subsec-examples-arbitrary-point-10",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-10",
  "type": "Checkpoint",
  "number": "2.2.61",
  "title": "Tangent Through Point, Parabola.",
  "body": " Tangent Through Point, Parabola  Find the coordinates of the points on the parabola where its tangent line passes through the point .  The tangent to at is , and it must pass through .  The points are and .  "
},
{
  "id": "subsec-examples-arbitrary-point-11",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-11",
  "type": "Checkpoint",
  "number": "2.2.62",
  "title": "Lines Through Point Tangent to Parabola.",
  "body": " Lines Through Point Tangent to Parabola  Find equations of both lines through the point that are tangent to the parabola . The tangent at has equation , and it must pass through . and  Show that there is no line through the point that is tangent to the parabola. Use and require it to pass through , then check whether is real. No tangent line exists.  "
},
{
  "id": "subsec-examples-arbitrary-point-12",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-12",
  "type": "Checkpoint",
  "number": "2.2.63",
  "title": "Y-Intercept of Tangent.",
  "body": " Y-Intercept of Tangent  Let be the -intercept of the tangent line to the graph of passing through the point . Find the value of .  The tangent at is , and it must pass through .  or  "
},
{
  "id": "subsec-examples-arbitrary-point-13",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-examples-arbitrary-point-13",
  "type": "Checkpoint",
  "number": "2.2.64",
  "title": "Points with Tangent Through Given Point.",
  "body": " Points with Tangent Through Given Point  Find all points on the graph of with tangent lines passing through the point .  and  "
},
{
  "id": "subsec-practice-advanced-2",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-2",
  "type": "Checkpoint",
  "number": "2.2.65",
  "title": "Steeper Tangent.",
  "body": " Steeper Tangent  Find all values of such that the tangent line to the graph of is steeper than the tangent line of .  leads to a quadratic inequality .  , or the interval  "
},
{
  "id": "subsec-practice-advanced-3",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-3",
  "type": "Checkpoint",
  "number": "2.2.66",
  "title": "Y-Intercept from X-Intercept.",
  "body": " Y-Intercept from X-Intercept  A tangent line to the graph of has an -intercept of . Find the -intercept of this tangent line.  The tangent at has equation , so its -intercept is .  The -intercept is 3.  "
},
{
  "id": "subsec-practice-advanced-4",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-4",
  "type": "Checkpoint",
  "number": "2.2.67",
  "title": "Find c: Line Tangent to Radical Curve.",
  "body": " Find c: Line Tangent to Radical Curve  Find the value of such that the line is tangent to the curve .  At the tangency point , solve and .   "
},
{
  "id": "subsec-practice-advanced-5",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-5",
  "type": "Checkpoint",
  "number": "2.2.68",
  "title": "Find c: Line Tangent to Parabola.",
  "body": " Find c: Line Tangent to Parabola  What is the value of such that the line is tangent to the parabola ?  At the tangency point , solve and .   "
},
{
  "id": "subsec-practice-advanced-6",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-6",
  "type": "Checkpoint",
  "number": "2.2.69",
  "title": "Tangent at Point, Second Intersection.",
  "body": " Tangent at Point, Second Intersection  Find an equation for the line that is tangent to the curve at the point . Use and .  The tangent line from part (a) intersects the curve at another point. Find the coordinates of this point. Solve .  "
},
{
  "id": "subsec-practice-advanced-7",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-7",
  "type": "Checkpoint",
  "number": "2.2.70",
  "title": "Abstract Function Differentiation.",
  "body": " Abstract Function Differentiation  Differentiate each function.    "
},
{
  "id": "subsec-practice-advanced-8",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-8",
  "type": "Checkpoint",
  "number": "2.2.71",
  "title": "Simplify Then Differentiate.",
  "body": " Simplify Then Differentiate  Differentiate each function.    , where is a positive constant  , where is a constant  "
},
{
  "id": "subsec-practice-advanced-9",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-9",
  "type": "Checkpoint",
  "number": "2.2.72",
  "title": "Given Function Values.",
  "body": " Given Function Values  Given that , , , and , find .  .   "
},
{
  "id": "subsec-practice-advanced-10",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-10",
  "type": "Checkpoint",
  "number": "2.2.73",
  "title": "Point on Curve with Given Tangent.",
  "body": " Point on Curve with Given Tangent  Find the point on the curve that has a tangent line with equation .  Compare the slope of the line with the derivative of the curve, then check that the point lies on both graphs.  The line is , so its slope is 4. For the curve, . Setting gives . Then , and the line also gives . So the line is tangent to the curve at .  "
},
{
  "id": "subsec-practice-advanced-11",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-11",
  "type": "Checkpoint",
  "number": "2.2.74",
  "title": "Tangent Lines Using Known Values.",
  "body": " Tangent Lines Using Known Values  Suppose and . Let and .  Find an equation of the line tangent to at .  Find an equation of the line tangent to at .  "
},
{
  "id": "subsec-practice-advanced-12",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-12",
  "type": "Checkpoint",
  "number": "2.2.75",
  "title": "Tangent Lines from Known Tangent Lines.",
  "body": " Tangent Lines from Known Tangent Lines  Suppose the line tangent to the graph of at is and the line tangent to the graph of at has slope 3 and passes through . Find an equation of the line tangent to the following curves at .     "
},
{
  "id": "subsec-practice-advanced-13",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-13",
  "type": "Checkpoint",
  "number": "2.2.76",
  "title": "Determine Constants b and c.",
  "body": " Determine Constants b and c  Determine the constants and such that the line tangent to at is .  The tangent line at has slope and passes through the point . So, we require and .  ,  "
},
{
  "id": "subsec-practice-advanced-14",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-14",
  "type": "Checkpoint",
  "number": "2.2.77",
  "title": "Find a Cubic Function.",
  "body": " Find a Cubic Function  Find a cubic function whose graph has horizontal tangents at the points and .  Use , , and , .   "
},
{
  "id": "subsec-practice-advanced-15",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-15",
  "type": "Checkpoint",
  "number": "2.2.78",
  "title": "Find a Parabola from Slope Conditions.",
  "body": " Find a Parabola from Slope Conditions  Find a parabola with equation that has slope 4 at , slope at , and passes through the point .  Use with and , then use .   "
},
{
  "id": "subsec-practice-advanced-16",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-16",
  "type": "Checkpoint",
  "number": "2.2.79",
  "title": "Find a,b,c,d from Tangent Conditions.",
  "body": " Find a,b,c,d from Tangent Conditions  Suppose the curve has a tangent line when with equation and a tangent line when with equation . Find the values of .  Use , , , and .  , , ,  "
},
{
  "id": "subsec-practice-advanced-17",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-17",
  "type": "Checkpoint",
  "number": "2.2.80",
  "title": "Tangent to Line at Origin.",
  "body": " Tangent to Line at Origin  The curve passes through the point and is tangent to the line at the origin. Find .  , ,  "
},
{
  "id": "subsec-practice-advanced-18",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-18",
  "type": "Checkpoint",
  "number": "2.2.81",
  "title": "Quadratic with Horizontal Tangent.",
  "body": " Quadratic with Horizontal Tangent  Determine a quadratic function if its graph passes through the point and it has a horizontal tangent at .  Use , , and .   "
},
{
  "id": "subsec-practice-advanced-19",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-practice-advanced-19",
  "type": "Checkpoint",
  "number": "2.2.82",
  "title": "Common Tangent of Two Curves.",
  "body": " Common Tangent of Two Curves  The curves and have a common tangent line at the point . Find .  Use , , and .  , ,  "
},
{
  "id": "subsec-disguised-derivatives-2",
  "level": "2",
  "url": "sec-basic-derivative-rules.html#subsec-disguised-derivatives-2",
  "type": "Exercise Group",
  "number": "2.2.83",
  "title": "Limits as Disguised Derivatives.",
  "body": " Limits as Disguised Derivatives  Evaluate each limit by first converting it to a derivative at a particular -value.  This is the definition of .  This is the definition of .  "
},
{
  "id": "sec-differentiability",
  "level": "1",
  "url": "sec-differentiability.html",
  "type": "Section",
  "number": "2.3",
  "title": "Differentiability",
  "body": " Differentiability   The derivative of a function does not always exist. In other words, we can't always find the slope of the tangent line to a function. This is because the derivative is a limit, and as we've seen, limits do not always exist.   If a function has a derivative at , then we say that is differentiable at .  If does not have a derivative at , then we say that is non-differentiable at .   Literally, differentiable means able to be differentiated , which means we can take its derivative.   Square Root Function  For the square root function , recall its derivative is (using the power rule).   The domain of is , because we can only take the square root of non-negative numbers.  However, the domain of is , because we need to also exclude , because we also cannot divide by zero.   In particular, is not differentiable at . Graph of and its derivative . Notice that the graph of at has slopes which are increasingly steep and positive. In other words, they approach . This is why the derivative does not exist at .    Derivative of Absolute Value Function  Consider the derivative of the absolute value function,   Graph of . It is a line with slope 1 for , a line with slope for , and there is a sharp corner at . Therefore, we expect that its derivative will be 1 for , for . Indeed,   For ,  For ,   However, at (the sharp corner), we have to use the limit definition of derivative, because the function is given by two different formulas on either side of .  First, intuitively, the derivative represents the slope of the graph. However, at , the function has two different slopes on each side of . Therefore, we expect that the derivative does not exist at . We can confirm this using the limit definition of derivative,   You might recognize this limit from one we have seen before: Limit with Absolute Value , which does not exist. To see this, we can evaluate the limit from the right and from the left,    From the right, as , , and so, Thus, from the right, the slopes approach 1 (this can be confirmed graphically).    However, from the left, as , , and so, From the left, the slopes approach .    Since these one sided limits are not equal, does not exist, and so the derivative does not exist. In summary,   Graphically: Graph of and its derivative . Notice that the graph of the derivative has a jump discontinuity at .  Note: The derivative of the absolute value function can be summarized concisely with a single formula, using the expression ,    The absolute value function shows that a function can be continuous at a point, but not have a derivative there.    Differentiability and Continuity  Intuitively, a function is differentiable at if its graph is smooth . In other words, it is continuous, but also, roughly, it bends gently and consistently, as opposed to having a sudden change in direction.   Differentiability Implies Continuity   If a function is differentiable at , then it is continuous at .   Equivalently, if is not continuous at , then is not differentiable at .     Intuitively, this means that if a function is smooth, then it must be continuous (it can't have a hole, jump, asymptote, etc.)  However, the reverse direction is not true. In that, if a function is continuous, this does not necessarily mean it will be differentiable.  To intuitively understand why this is always true, it is helpful to think about the equivalent statement:  If a function is not continuous at a point (it has a break, jump, or asymptote, etc.), then it must be not be differentiable at that point (the slope of a tangent line can't be found).  In this way, differentiability is a stronger condition than continuity, in that to be differentiable, you have to be continuous at a bare minimum, and also something more.  The following four graphs illustrate this. Each level adds a stronger requirement that makes the graph more nice .     In summary,   Every differentiable function is continuous, but not every continuous function is differentiable.  Every continuous function is defined, but not every defined function is continuous.     Examples   Differentiability of  For the function , determine if is differentiable at .  Use the definition of derivative, .  Yes, and .    Continuous but Not Differentiable  Give an example of a function that is continuous on but is not differentiable at .  Think of the absolute value function.  .    Domain of and  Find and state the domains of and .  , domain of is , domain of is .  , domain of is , domain of is .  , domain of is , domain of is .  , domain of is , domain of is .    Piecewise Linear and Quadratic   Let    Where is differentiable?  Find an expression for .    Graph of  Let .  For what values of is not differentiable? Find where . and .  Find a formula for .  Sketch the graph of and . Use for and for . is two upward-opening arms for and a downward-opening arc on , and is outside and inside.    Piecewise Quadratic and Linear   Let   Is differentiable at 1? Sketch the graphs of and .   Compare the left and right derivatives at .  is not differentiable at 1, and for while for .    Three-Piece Function   Let   At what numbers is differentiable? Give a formula for and sketch the graphs of and .   Check differentiability at the junctions and .  is differentiable for all except , and    Differentiability of  Let .  For what values of is differentiable? Find where . All except and .  Find a formula for .  Sketch the graphs of and . Use for and for . is two upward-opening arms for and a downward-opening arc on , and is outside and inside.    Differentiability of  Let .  For what values of is not differentiable? Find where . is not differentiable at and .  Find a formula for , and sketch the graph of . Write as a piecewise function first. for or , for , and is undefined at .  Find at , 0, and 3. Use the formula from part (b). , , and .    Sum of Absolute Values  Let .  Where is not differentiable? Find where and where . is not differentiable at and .  Find a formula for .  Sketch the graphs of and . Use for , for , and for . is a line with slope for , a horizontal line at height 3 for , and a line with slope 2 for . The graph of is a line with slope 0 at height -2 for , a line with slope 0 at height 0 for , and a line with slope 0 at height 2 for .    Finding and for Differentiability  Let Find the values of and that make differentiable everywhere.  The left and right derivatives at must be equal, and must be continuous at .  and .    Finding for Differentiability   Let   Find the value of that makes the following function differentiable for all -values.   The left and right derivatives at must be equal.  .    Finding and for Differentiability  Find the values of and that make the following function differentiable for all -values.  The left and right derivatives at must be equal, and must be continuous at .  and .    Piecewise Quadratic Derivative   Let   Find the derivative of .      "
},
{
  "id": "sec-differentiability-2-2-1-1",
  "level": "2",
  "url": "sec-differentiability.html#sec-differentiability-2-2-1-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differentiable "
},
{
  "id": "sec-differentiability-2-2-2-1",
  "level": "2",
  "url": "sec-differentiability.html#sec-differentiability-2-2-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "non-differentiable "
},
{
  "id": "sec-differentiability-2-4",
  "level": "2",
  "url": "sec-differentiability.html#sec-differentiability-2-4",
  "type": "Example",
  "number": "2.3.1",
  "title": "Square Root Function.",
  "body": " Square Root Function  For the square root function , recall its derivative is (using the power rule).   The domain of is , because we can only take the square root of non-negative numbers.  However, the domain of is , because we need to also exclude , because we also cannot divide by zero.   In particular, is not differentiable at . Graph of and its derivative . Notice that the graph of at has slopes which are increasingly steep and positive. In other words, they approach . This is why the derivative does not exist at .  "
},
{
  "id": "sec-differentiability-2-5",
  "level": "2",
  "url": "sec-differentiability.html#sec-differentiability-2-5",
  "type": "Example",
  "number": "2.3.2",
  "title": "Derivative of Absolute Value Function.",
  "body": " Derivative of Absolute Value Function  Consider the derivative of the absolute value function,   Graph of . It is a line with slope 1 for , a line with slope for , and there is a sharp corner at . Therefore, we expect that its derivative will be 1 for , for . Indeed,   For ,  For ,   However, at (the sharp corner), we have to use the limit definition of derivative, because the function is given by two different formulas on either side of .  First, intuitively, the derivative represents the slope of the graph. However, at , the function has two different slopes on each side of . Therefore, we expect that the derivative does not exist at . We can confirm this using the limit definition of derivative,   You might recognize this limit from one we have seen before: Limit with Absolute Value , which does not exist. To see this, we can evaluate the limit from the right and from the left,    From the right, as , , and so, Thus, from the right, the slopes approach 1 (this can be confirmed graphically).    However, from the left, as , , and so, From the left, the slopes approach .    Since these one sided limits are not equal, does not exist, and so the derivative does not exist. In summary,   Graphically: Graph of and its derivative . Notice that the graph of the derivative has a jump discontinuity at .  Note: The derivative of the absolute value function can be summarized concisely with a single formula, using the expression ,   "
},
{
  "id": "thm-differentiability-implies-continuity",
  "level": "2",
  "url": "sec-differentiability.html#thm-differentiability-implies-continuity",
  "type": "Theorem",
  "number": "2.3.3",
  "title": "Differentiability Implies Continuity.",
  "body": " Differentiability Implies Continuity   If a function is differentiable at , then it is continuous at .   Equivalently, if is not continuous at , then is not differentiable at .    "
},
{
  "id": "subsec-differentiability-examples-2",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-2",
  "type": "Checkpoint",
  "number": "2.3.4",
  "title": "Differentiability of <span class=\"process-math\">\\(x\\abs{x}\\)<\/span>.",
  "body": " Differentiability of  For the function , determine if is differentiable at .  Use the definition of derivative, .  Yes, and .  "
},
{
  "id": "subsec-differentiability-examples-3",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-3",
  "type": "Checkpoint",
  "number": "2.3.5",
  "title": "Continuous but Not Differentiable.",
  "body": " Continuous but Not Differentiable  Give an example of a function that is continuous on but is not differentiable at .  Think of the absolute value function.  .  "
},
{
  "id": "subsec-differentiability-examples-4",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-4",
  "type": "Exercise Group",
  "number": "2.3.6",
  "title": "Domain of <span class=\"process-math\">\\(f\\)<\/span> and <span class=\"process-math\">\\(f'\\)<\/span>.",
  "body": " Domain of and  Find and state the domains of and .  , domain of is , domain of is .  , domain of is , domain of is .  , domain of is , domain of is .  , domain of is , domain of is .  "
},
{
  "id": "subsec-differentiability-examples-5",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-5",
  "type": "Checkpoint",
  "number": "2.3.7",
  "title": "Piecewise Linear and Quadratic.",
  "body": " Piecewise Linear and Quadratic   Let    Where is differentiable?  Find an expression for .  "
},
{
  "id": "subsec-differentiability-examples-6",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-6",
  "type": "Checkpoint",
  "number": "2.3.8",
  "title": "Graph of <span class=\"process-math\">\\(\\abs{x^2-4}\\)<\/span>.",
  "body": " Graph of  Let .  For what values of is not differentiable? Find where . and .  Find a formula for .  Sketch the graph of and . Use for and for . is two upward-opening arms for and a downward-opening arc on , and is outside and inside.  "
},
{
  "id": "subsec-differentiability-examples-7",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-7",
  "type": "Checkpoint",
  "number": "2.3.9",
  "title": "Piecewise Quadratic and Linear.",
  "body": " Piecewise Quadratic and Linear   Let   Is differentiable at 1? Sketch the graphs of and .   Compare the left and right derivatives at .  is not differentiable at 1, and for while for .  "
},
{
  "id": "subsec-differentiability-examples-8",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-8",
  "type": "Checkpoint",
  "number": "2.3.10",
  "title": "Three-Piece Function.",
  "body": " Three-Piece Function   Let   At what numbers is differentiable? Give a formula for and sketch the graphs of and .   Check differentiability at the junctions and .  is differentiable for all except , and  "
},
{
  "id": "subsec-differentiability-examples-9",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-9",
  "type": "Checkpoint",
  "number": "2.3.11",
  "title": "Differentiability of <span class=\"process-math\">\\(\\abs{x^2-9}\\)<\/span>.",
  "body": " Differentiability of  Let .  For what values of is differentiable? Find where . All except and .  Find a formula for .  Sketch the graphs of and . Use for and for . is two upward-opening arms for and a downward-opening arc on , and is outside and inside.  "
},
{
  "id": "subsec-differentiability-examples-10",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-10",
  "type": "Checkpoint",
  "number": "2.3.12",
  "title": "Differentiability of <span class=\"process-math\">\\(\\abs{x^2-1}\\)<\/span>.",
  "body": " Differentiability of  Let .  For what values of is not differentiable? Find where . is not differentiable at and .  Find a formula for , and sketch the graph of . Write as a piecewise function first. for or , for , and is undefined at .  Find at , 0, and 3. Use the formula from part (b). , , and .  "
},
{
  "id": "subsec-differentiability-examples-11",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-11",
  "type": "Checkpoint",
  "number": "2.3.13",
  "title": "Sum of Absolute Values.",
  "body": " Sum of Absolute Values  Let .  Where is not differentiable? Find where and where . is not differentiable at and .  Find a formula for .  Sketch the graphs of and . Use for , for , and for . is a line with slope for , a horizontal line at height 3 for , and a line with slope 2 for . The graph of is a line with slope 0 at height -2 for , a line with slope 0 at height 0 for , and a line with slope 0 at height 2 for .  "
},
{
  "id": "subsec-differentiability-examples-12",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-12",
  "type": "Checkpoint",
  "number": "2.3.14",
  "title": "Finding <span class=\"process-math\">\\(m\\)<\/span> and <span class=\"process-math\">\\(b\\)<\/span> for Differentiability.",
  "body": " Finding and for Differentiability  Let Find the values of and that make differentiable everywhere.  The left and right derivatives at must be equal, and must be continuous at .  and .  "
},
{
  "id": "subsec-differentiability-examples-13",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-13",
  "type": "Checkpoint",
  "number": "2.3.15",
  "title": "Finding <span class=\"process-math\">\\(a\\)<\/span> for Differentiability.",
  "body": " Finding for Differentiability   Let   Find the value of that makes the following function differentiable for all -values.   The left and right derivatives at must be equal.  .  "
},
{
  "id": "subsec-differentiability-examples-14",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-14",
  "type": "Checkpoint",
  "number": "2.3.16",
  "title": "Finding <span class=\"process-math\">\\(a\\)<\/span> and <span class=\"process-math\">\\(b\\)<\/span> for Differentiability.",
  "body": " Finding and for Differentiability  Find the values of and that make the following function differentiable for all -values.  The left and right derivatives at must be equal, and must be continuous at .  and .  "
},
{
  "id": "subsec-differentiability-examples-15",
  "level": "2",
  "url": "sec-differentiability.html#subsec-differentiability-examples-15",
  "type": "Checkpoint",
  "number": "2.3.17",
  "title": "Piecewise Quadratic Derivative.",
  "body": " Piecewise Quadratic Derivative   Let   Find the derivative of .    "
},
{
  "id": "sec-product-rule",
  "level": "1",
  "url": "sec-product-rule.html",
  "type": "Section",
  "number": "3.1",
  "title": "The Product Rule",
  "body": " The Product Rule   The rule for differentiating a product of functions is slightly more complicated than the previous rules.   The Derivative of a Product Is Not the Product of the Derivatives  One might at first glance think that the derivative of a product of two functions should be the product of the derivatives. Especially because the derivative of a sum is the sum of the derivatives (sum rule). Unfortunately, this is not true. In other words,   For example, if and , the derivative of the product is,   However, and , so , which is not the same as .    Product Rule    Or, with the function arguments,   Or,     Intuitively, if we call the 1st function and the 2nd function, then it says the derivative of their product is,   It's like writing the product twice, and each time you take the derivative of exactly one of the functions.   Note that because the two terms are added, their order doesn't matter. So .    Simple Product (Expanding Also Works)   Find the derivative of .    This is the product of and , so the product rule says,   Then, we can expand and simplify,   In this case, you may recognize that we could have expanded the function first, and then differentiated term by term,   Then,   Both methods give the same answer. Here, expanding first is a bit simpler, because the expansion isn't too challenging.     More Complicated Product   Find the derivative of .    In this case, expanding is more complicated, so the product rule would work better.   This is a valid final answer. If we need the derivative at a specific point, say , we can plug in directly without expanding,   This is much faster than trying to expand everything first.     Product with Radicals   Differentiate .    Expanding is a bit complicated here, because there are 2 radicals. Instead, we can use the product rule,   This is a valid final answer, however, if you wanted to plug in a specific value of , it is helpful to rewrite the exponents as positive,   Note that and .    In general,   Expand first if it's simple to do, and would make the function simpler.  Use the product rule if the expansion is complicated and would take a long time.   Later on, we'll see that there are many situations where you can't expand.    Examples   Product Rule (No Simplification)  Find each derivative, using the product rule. No need to simplify your answer.         Product Rule Two Ways  Find each derivative in two ways: using the product rule, and by expanding first. Verify that both answers are equal, by simplifying.           Evaluate at a Point  Evaluate each derivative at the given point.  ,  ,  , find  ,  ,  ,  ,    Tangent Lines  Find the equation of the tangent line to the given curve at the given point.  at  at    Differentiate and Simplify  Find each derivative and simplify.                 Differentiate and Simplify (Radicals)  Find each derivative and simplify.          Differentiate and Simplify (More Radicals)  Find each derivative and simplify.       Differentiate with Constants  Find each derivative and simplify.  , where are constants  , where and are constants    Negative Exponents  Find each derivative.         . Hint: Rewrite as and use power rule.     Slope with Negative Exponents  Find the slope of at .     Derivative Two Ways  If , find two ways: (a) by using the Product Rule, and (b) by expanding first.     Derivative at a Point  Find each derivative at the given point.  ,  ,    Horizontal Tangent (Linear Factors)  Find the points where the tangent to is horizontal.     Horizontal Tangent (Repeated Factor)  Find the points where the tangent to is horizontal.      Extended Product Rule (3 or More Factors)  The product rule can be extended to 3 functions multiplied together. It turns out that,   Observe the pattern: there are 3 terms, and in each term, exactly one of the functions is differentiated, and the other two are left unchanged.   This rule comes from using the product rule twice. First, we can think of as (the function together, multiplied by ). Then, applying the product rule to , we get,   Then, for , we can apply the product rule again, to get,     Three-Factor Product Rule  Find each derivative, using the product rule for 3 functions, and simplify.      Three-Factor Derivative at a Point  Find the derivative of at .      Product Rule with Given Function Values   Given Function Values  Find the indicated derivative using the given function values.  , , , . Find .  , , , . Find .  , , , . Find .  , , , . Find where .  , , , . Find .    Tangent Line from Given Values  Find the equation of the tangent line to the graph of at , given that , , , .  , .      Advanced Examples   Derivative with Unknown Function  If is a differentiable function, find an expression for the derivative of each of the following functions.        Slope of xf(x)  Find the slope of the tangent line to at , given , .  .     Tangent to xf(x)  Given that , , and . Find the tangent to at .  , .     Tangent to x²f(x)  Given that , , . Find the tangent to at .  , .     Tangent Using Given Tangent  The tangent to at is . Find the tangent to at .  , ; , point .     Second Derivative  Given that and for all , find .  , so .     Tangent from Two Tangent Lines  The tangent to at is and the tangent to at is . Find the tangent to at .  , , , ; , point .     Derivative of [f(x)]²  Show that , using the product rule with .  Use part (a) to differentiate .    Derivative of [f(x)]³  Show that , using the product rule for 3 functions.     In fact, the pattern for the derivative of a product of 3 functions continues for any number of functions. For example, for 4 functions, say, , we have,   In general, for functions, say, ,     f'(0) for n-Factor Product  If , find .  Use the general product rule, and plug in .  , which is the sum of the first natural numbers, which is equal to .    "
},
{
  "id": "sec-product-rule-2-2",
  "level": "2",
  "url": "sec-product-rule.html#sec-product-rule-2-2",
  "type": "Example",
  "number": "3.1.1",
  "title": "The Derivative of a Product Is Not the Product of the Derivatives.",
  "body": " The Derivative of a Product Is Not the Product of the Derivatives  One might at first glance think that the derivative of a product of two functions should be the product of the derivatives. Especially because the derivative of a sum is the sum of the derivatives (sum rule). Unfortunately, this is not true. In other words,   For example, if and , the derivative of the product is,   However, and , so , which is not the same as .  "
},
{
  "id": "thm-product-rule",
  "level": "2",
  "url": "sec-product-rule.html#thm-product-rule",
  "type": "Theorem",
  "number": "3.1.2",
  "title": "Product Rule.",
  "body": " Product Rule    Or, with the function arguments,   Or,    "
},
{
  "id": "sec-product-rule-2-7",
  "level": "2",
  "url": "sec-product-rule.html#sec-product-rule-2-7",
  "type": "Remark",
  "number": "3.1.3",
  "title": "",
  "body": " Note that because the two terms are added, their order doesn't matter. So .  "
},
{
  "id": "sec-product-rule-2-8",
  "level": "2",
  "url": "sec-product-rule.html#sec-product-rule-2-8",
  "type": "Example",
  "number": "3.1.4",
  "title": "Simple Product (Expanding Also Works).",
  "body": " Simple Product (Expanding Also Works)   Find the derivative of .    This is the product of and , so the product rule says,   Then, we can expand and simplify,   In this case, you may recognize that we could have expanded the function first, and then differentiated term by term,   Then,   Both methods give the same answer. Here, expanding first is a bit simpler, because the expansion isn't too challenging.   "
},
{
  "id": "sec-product-rule-2-9",
  "level": "2",
  "url": "sec-product-rule.html#sec-product-rule-2-9",
  "type": "Example",
  "number": "3.1.5",
  "title": "More Complicated Product.",
  "body": " More Complicated Product   Find the derivative of .    In this case, expanding is more complicated, so the product rule would work better.   This is a valid final answer. If we need the derivative at a specific point, say , we can plug in directly without expanding,   This is much faster than trying to expand everything first.   "
},
{
  "id": "sec-product-rule-2-10",
  "level": "2",
  "url": "sec-product-rule.html#sec-product-rule-2-10",
  "type": "Example",
  "number": "3.1.6",
  "title": "Product with Radicals.",
  "body": " Product with Radicals   Differentiate .    Expanding is a bit complicated here, because there are 2 radicals. Instead, we can use the product rule,   This is a valid final answer, however, if you wanted to plug in a specific value of , it is helpful to rewrite the exponents as positive,   Note that and .   "
},
{
  "id": "subsec-product-rule-examples-2",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-2",
  "type": "Exercise Group",
  "number": "3.1.7",
  "title": "Product Rule (No Simplification).",
  "body": " Product Rule (No Simplification)  Find each derivative, using the product rule. No need to simplify your answer.       "
},
{
  "id": "subsec-product-rule-examples-3",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-3",
  "type": "Exercise Group",
  "number": "3.1.8",
  "title": "Product Rule Two Ways.",
  "body": " Product Rule Two Ways  Find each derivative in two ways: using the product rule, and by expanding first. Verify that both answers are equal, by simplifying.         "
},
{
  "id": "subsec-product-rule-examples-4",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-4",
  "type": "Exercise Group",
  "number": "3.1.9",
  "title": "Evaluate at a Point.",
  "body": " Evaluate at a Point  Evaluate each derivative at the given point.  ,  ,  , find  ,  ,  ,  ,  "
},
{
  "id": "subsec-product-rule-examples-5",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-5",
  "type": "Exercise Group",
  "number": "3.1.10",
  "title": "Tangent Lines.",
  "body": " Tangent Lines  Find the equation of the tangent line to the given curve at the given point.  at  at  "
},
{
  "id": "subsec-product-rule-examples-6",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-6",
  "type": "Exercise Group",
  "number": "3.1.11",
  "title": "Differentiate and Simplify.",
  "body": " Differentiate and Simplify  Find each derivative and simplify.               "
},
{
  "id": "subsec-product-rule-examples-7",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-7",
  "type": "Exercise Group",
  "number": "3.1.12",
  "title": "Differentiate and Simplify (Radicals).",
  "body": " Differentiate and Simplify (Radicals)  Find each derivative and simplify.        "
},
{
  "id": "subsec-product-rule-examples-8",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-8",
  "type": "Exercise Group",
  "number": "3.1.13",
  "title": "Differentiate and Simplify (More Radicals).",
  "body": " Differentiate and Simplify (More Radicals)  Find each derivative and simplify.     "
},
{
  "id": "subsec-product-rule-examples-9",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-9",
  "type": "Exercise Group",
  "number": "3.1.14",
  "title": "Differentiate with Constants.",
  "body": " Differentiate with Constants  Find each derivative and simplify.  , where are constants  , where and are constants  "
},
{
  "id": "subsec-product-rule-examples-10",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-10",
  "type": "Exercise Group",
  "number": "3.1.15",
  "title": "Negative Exponents.",
  "body": " Negative Exponents  Find each derivative.         . Hint: Rewrite as and use power rule.   "
},
{
  "id": "subsec-product-rule-examples-11",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-11",
  "type": "Checkpoint",
  "number": "3.1.16",
  "title": "Slope with Negative Exponents.",
  "body": " Slope with Negative Exponents  Find the slope of at .   "
},
{
  "id": "subsec-product-rule-examples-12",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-12",
  "type": "Checkpoint",
  "number": "3.1.17",
  "title": "Derivative Two Ways.",
  "body": " Derivative Two Ways  If , find two ways: (a) by using the Product Rule, and (b) by expanding first.   "
},
{
  "id": "subsec-product-rule-examples-13",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-13",
  "type": "Exercise Group",
  "number": "3.1.18",
  "title": "Derivative at a Point.",
  "body": " Derivative at a Point  Find each derivative at the given point.  ,  ,  "
},
{
  "id": "subsec-product-rule-examples-14",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-14",
  "type": "Checkpoint",
  "number": "3.1.19",
  "title": "Horizontal Tangent (Linear Factors).",
  "body": " Horizontal Tangent (Linear Factors)  Find the points where the tangent to is horizontal.   "
},
{
  "id": "subsec-product-rule-examples-15",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-examples-15",
  "type": "Checkpoint",
  "number": "3.1.20",
  "title": "Horizontal Tangent (Repeated Factor).",
  "body": " Horizontal Tangent (Repeated Factor)  Find the points where the tangent to is horizontal.   "
},
{
  "id": "subsec-extended-product-rule-5",
  "level": "2",
  "url": "sec-product-rule.html#subsec-extended-product-rule-5",
  "type": "Remark",
  "number": "3.1.21",
  "title": "",
  "body": " This rule comes from using the product rule twice. First, we can think of as (the function together, multiplied by ). Then, applying the product rule to , we get,   Then, for , we can apply the product rule again, to get,   "
},
{
  "id": "subsec-extended-product-rule-6",
  "level": "2",
  "url": "sec-product-rule.html#subsec-extended-product-rule-6",
  "type": "Exercise Group",
  "number": "3.1.22",
  "title": "Three-Factor Product Rule.",
  "body": " Three-Factor Product Rule  Find each derivative, using the product rule for 3 functions, and simplify.    "
},
{
  "id": "subsec-extended-product-rule-7",
  "level": "2",
  "url": "sec-product-rule.html#subsec-extended-product-rule-7",
  "type": "Checkpoint",
  "number": "3.1.23",
  "title": "Three-Factor Derivative at a Point.",
  "body": " Three-Factor Derivative at a Point  Find the derivative of at .   "
},
{
  "id": "subsec-product-rule-given-values-2",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-given-values-2",
  "type": "Exercise Group",
  "number": "3.1.24",
  "title": "Given Function Values.",
  "body": " Given Function Values  Find the indicated derivative using the given function values.  , , , . Find .  , , , . Find .  , , , . Find .  , , , . Find where .  , , , . Find .  "
},
{
  "id": "subsec-product-rule-given-values-3",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-given-values-3",
  "type": "Checkpoint",
  "number": "3.1.25",
  "title": "Tangent Line from Given Values.",
  "body": " Tangent Line from Given Values  Find the equation of the tangent line to the graph of at , given that , , , .  , .   "
},
{
  "id": "subsec-product-rule-advanced-2",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-2",
  "type": "Checkpoint",
  "number": "3.1.26",
  "title": "Derivative with Unknown Function.",
  "body": " Derivative with Unknown Function  If is a differentiable function, find an expression for the derivative of each of the following functions.      "
},
{
  "id": "subsec-product-rule-advanced-3",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-3",
  "type": "Checkpoint",
  "number": "3.1.27",
  "title": "Slope of xf(x).",
  "body": " Slope of xf(x)  Find the slope of the tangent line to at , given , .  .   "
},
{
  "id": "subsec-product-rule-advanced-4",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-4",
  "type": "Checkpoint",
  "number": "3.1.28",
  "title": "Tangent to xf(x).",
  "body": " Tangent to xf(x)  Given that , , and . Find the tangent to at .  , .   "
},
{
  "id": "subsec-product-rule-advanced-5",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-5",
  "type": "Checkpoint",
  "number": "3.1.29",
  "title": "Tangent to x²f(x).",
  "body": " Tangent to x²f(x)  Given that , , . Find the tangent to at .  , .   "
},
{
  "id": "subsec-product-rule-advanced-6",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-6",
  "type": "Checkpoint",
  "number": "3.1.30",
  "title": "Tangent Using Given Tangent.",
  "body": " Tangent Using Given Tangent  The tangent to at is . Find the tangent to at .  , ; , point .   "
},
{
  "id": "subsec-product-rule-advanced-7",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-7",
  "type": "Checkpoint",
  "number": "3.1.31",
  "title": "Second Derivative.",
  "body": " Second Derivative  Given that and for all , find .  , so .   "
},
{
  "id": "subsec-product-rule-advanced-8",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-8",
  "type": "Checkpoint",
  "number": "3.1.32",
  "title": "Tangent from Two Tangent Lines.",
  "body": " Tangent from Two Tangent Lines  The tangent to at is and the tangent to at is . Find the tangent to at .  , , , ; , point .   "
},
{
  "id": "subsec-product-rule-advanced-9",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-9",
  "type": "Checkpoint",
  "number": "3.1.33",
  "title": "Derivative of [f(x)]².",
  "body": " Derivative of [f(x)]²  Show that , using the product rule with .  Use part (a) to differentiate .  "
},
{
  "id": "subsec-product-rule-advanced-10",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-10",
  "type": "Checkpoint",
  "number": "3.1.34",
  "title": "Derivative of [f(x)]³.",
  "body": " Derivative of [f(x)]³  Show that , using the product rule for 3 functions.   "
},
{
  "id": "subsec-product-rule-advanced-11",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-11",
  "type": "Remark",
  "number": "3.1.35",
  "title": "",
  "body": " In fact, the pattern for the derivative of a product of 3 functions continues for any number of functions. For example, for 4 functions, say, , we have,   In general, for functions, say, ,   "
},
{
  "id": "subsec-product-rule-advanced-12",
  "level": "2",
  "url": "sec-product-rule.html#subsec-product-rule-advanced-12",
  "type": "Checkpoint",
  "number": "3.1.36",
  "title": "f’(0) for n-Factor Product.",
  "body": " f'(0) for n-Factor Product  If , find .  Use the general product rule, and plug in .  , which is the sum of the first natural numbers, which is equal to .  "
},
{
  "id": "sec-implicit-differentiation",
  "level": "1",
  "url": "sec-implicit-differentiation.html",
  "type": "Section",
  "number": "3.2",
  "title": "Implicit Differentiation",
  "body": " Implicit Differentiation    Implicit Curves and Their Slopes  The slope of the curve is given by the derivative . However, not all curves are defined by explicit functions, where is isolated and is given as a function of . Some functions are implicit , defined by a relation between and . For example,   Basically,   Explicit means is isolated.  Implicit means the is not isolated, so the and terms are mixed together.    For example, a circle with radius 1 centered at the origin (the unit circle) has the equation,   For the entire graph, this is not a function, because it fails the vertical line test. However, it is still something which we could create tangent lines for.  We want to take derivatives of these kinds of curves. To do so, one strategy would be to isolate , and then take the derivative like we have done previously. In this case,   This leads to two different functions, say and . The first is for the top semicircle, and the second is for the bottom semicircle ( Desmos link ).   For some equations, it is possible to solve for as an explicit function (or possibly multiple functions) of . However, in many other more complicated cases, this is difficult or actually algebraically impossible.  In fact, it is not necessary to solve for explicitly to find the derivative. Instead, we can use a technique called implicit differentiation .   Motivational Example: Circle  Consider the unit circle, with equation . The idea is that we can take the derivative of both sides of the equation,   As usual,   (power rule) and,  (derivative of a constant is zero)   However, is a bit different, because represents a function of , so instead of , we could more precisely write , like,   This means that is like a composition of function, with as the inner function, and the square is the outer function. This means we have to use the chain rule,   Then, the equation becomes,   Then, we want to solve for the derivative , so we can isolate it in the equation,   This means that for any point on the unit circle, the slope of the tangent line at that point is . For example, for the point , the derivative (slope) at that point is,   Note that is included in the formula for the derivative (not just ), and this is totally normal and ok.  Also, we can use the derivative formula to find where the graph has a horizontal tangent, and also where it has a vertical tangent.   There is a horizontal tangent if , or . This means that . Plugging this into the curve equation , we get , so . So, and . This should make sense graphically.  For vertical tangents, this is basically where the derivative is undefined, because of division by 0. Here, it is when . Plugging this into the equation, we get , so , and so the points are and .     Horizontal Parabolas  Consider the equation (or ). This equation represents a horizontal parabola. We could solve this equation for , by taking the square root of both sides to get . In other words, this defines two functions of , and . We could take the derivative of each individually, to get,   Instead, using implicit differentiation, we can take the derivative of both together. Differentiate both sides of the equation,     Folium of Descartes  The equation represents a curve called the folium of Descartes ( folium is Latin for leaf ). Notice that and are mixed together, so this is an implicit equation. It is technically possible to solve for in this formula, however this requires advanced techniques, and the explicit expression is very complicated, making the derivative tedious to compute. Instead, using implicit differentiation, take the derivative of both sides,   Then, solving for ,   Then, for example, for the point on the curve (you can verify that is indeed on the curve, by plugging it into the equation , and verifying that both sides are equal),   Then, the equation of the tangent line at is,   We can also consider where on this curve has a horizontal tangent line. This occurs when , or,   This occurs when the numerator is equal to 0, or , or . This doesn't give a particular point, but instead a relationship between and . Combining this with the original curve equation, this forms like a system of equations,   Then, solving this will give us the points where the tangent line is horizontal.   Then, substituting back into the equation , we get and . Therefore, there is a horizontal tangent at and .     Summary of Implicit Differentiation  In summary, to do implicit differentiation:   Differentiate both sides (with respect to ), i.e. take of both sides .   When differentiating any term involving , treat as a function of , and use the chain rule (basically, multiply by at the end). Keep in mind that,    Solve for (isolate ) in the equation.   Some notes:   You can use either or to represent the derivative of with respect to . The latter notation is a bit more compact.  With implicit differentiation, the derivative is usually in terms of both  and  . This means, to evaluate the derivative at a particular point, it is necessary to know both coordinates. In contrast, the derivative of an explicit function only requires .  We can think of the derivative as an operator that we can apply to both sides of the equation. This is analogous to how we can square both sides, or take the logarithm of both sides.  Implicit differentiation also has the advantage that it leads to one formula for the derivative, that applies to all points on the graph, even if the graph may have 2 or 3 or even more separate function equations.     Horizontal and Vertical Tangents   Horizontal tangents occur when .  Vertical tangents occur when is undefined.   For a curve with ,   Horizontal tangents when .  Vertical tangents when .   Note: technically, if both the numerator and denominator are 0, then this is a separate case and the regular rules don't apply.   "
},
{
  "id": "sec-implicit-curves-slopes-2",
  "level": "2",
  "url": "sec-implicit-differentiation.html#sec-implicit-curves-slopes-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "explicit implicit "
},
{
  "id": "sec-implicit-curves-slopes-5-1-1",
  "level": "2",
  "url": "sec-implicit-differentiation.html#sec-implicit-curves-slopes-5-1-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Explicit "
},
{
  "id": "sec-implicit-curves-slopes-5-2-1",
  "level": "2",
  "url": "sec-implicit-differentiation.html#sec-implicit-curves-slopes-5-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Implicit "
},
{
  "id": "ex-circle-intro",
  "level": "2",
  "url": "sec-implicit-differentiation.html#ex-circle-intro",
  "type": "Example",
  "number": "3.2.1",
  "title": "",
  "body": " For example, a circle with radius 1 centered at the origin (the unit circle) has the equation,   For the entire graph, this is not a function, because it fails the vertical line test. However, it is still something which we could create tangent lines for.  We want to take derivatives of these kinds of curves. To do so, one strategy would be to isolate , and then take the derivative like we have done previously. In this case,   This leads to two different functions, say and . The first is for the top semicircle, and the second is for the bottom semicircle ( Desmos link ).  "
},
{
  "id": "ex-motivational-circle",
  "level": "2",
  "url": "sec-implicit-differentiation.html#ex-motivational-circle",
  "type": "Example",
  "number": "3.2.2",
  "title": "Motivational Example: Circle.",
  "body": " Motivational Example: Circle  Consider the unit circle, with equation . The idea is that we can take the derivative of both sides of the equation,   As usual,   (power rule) and,  (derivative of a constant is zero)   However, is a bit different, because represents a function of , so instead of , we could more precisely write , like,   This means that is like a composition of function, with as the inner function, and the square is the outer function. This means we have to use the chain rule,   Then, the equation becomes,   Then, we want to solve for the derivative , so we can isolate it in the equation,   This means that for any point on the unit circle, the slope of the tangent line at that point is . For example, for the point , the derivative (slope) at that point is,   Note that is included in the formula for the derivative (not just ), and this is totally normal and ok.  Also, we can use the derivative formula to find where the graph has a horizontal tangent, and also where it has a vertical tangent.   There is a horizontal tangent if , or . This means that . Plugging this into the curve equation , we get , so . So, and . This should make sense graphically.  For vertical tangents, this is basically where the derivative is undefined, because of division by 0. Here, it is when . Plugging this into the equation, we get , so , and so the points are and .   "
},
{
  "id": "ex-horizontal-parabolas",
  "level": "2",
  "url": "sec-implicit-differentiation.html#ex-horizontal-parabolas",
  "type": "Example",
  "number": "3.2.3",
  "title": "Horizontal Parabolas.",
  "body": " Horizontal Parabolas  Consider the equation (or ). This equation represents a horizontal parabola. We could solve this equation for , by taking the square root of both sides to get . In other words, this defines two functions of , and . We could take the derivative of each individually, to get,   Instead, using implicit differentiation, we can take the derivative of both together. Differentiate both sides of the equation,   "
},
{
  "id": "ex-folium-descartes",
  "level": "2",
  "url": "sec-implicit-differentiation.html#ex-folium-descartes",
  "type": "Example",
  "number": "3.2.4",
  "title": "Folium of Descartes.",
  "body": " Folium of Descartes  The equation represents a curve called the folium of Descartes ( folium is Latin for leaf ). Notice that and are mixed together, so this is an implicit equation. It is technically possible to solve for in this formula, however this requires advanced techniques, and the explicit expression is very complicated, making the derivative tedious to compute. Instead, using implicit differentiation, take the derivative of both sides,   Then, solving for ,   Then, for example, for the point on the curve (you can verify that is indeed on the curve, by plugging it into the equation , and verifying that both sides are equal),   Then, the equation of the tangent line at is,   We can also consider where on this curve has a horizontal tangent line. This occurs when , or,   This occurs when the numerator is equal to 0, or , or . This doesn't give a particular point, but instead a relationship between and . Combining this with the original curve equation, this forms like a system of equations,   Then, solving this will give us the points where the tangent line is horizontal.   Then, substituting back into the equation , we get and . Therefore, there is a horizontal tangent at and .  "
},
{
  "id": "sec-increasing-and-decreasing-functions",
  "level": "1",
  "url": "sec-increasing-and-decreasing-functions.html",
  "type": "Section",
  "number": "4.1",
  "title": "Increasing and Decreasing Functions",
  "body": " Increasing and Decreasing Functions   Derivatives provide a lot of information about the shape of a function's graph. First, we will analyze whether functions are increasing or decreasing.    Increasing and Decreasing Functions  Recall what it means for a function to be increasing or decreasing.           Increasing and decreasing functions    A function is increasing if when increases, increases.    A function is decreasing if when increases, decreases.     In other words,    Increasing and decreasing come from the perspective of reading from left to right (or, with increasing ).     Increasing\/Decreasing Test (Positive Derivative Implies Increasing)  Increasing and decreasing directly relate to derivatives. Recall that the value of the derivative represents the slope of the tangent line of . This means that,    If , then the tangent line has positive slope, and its graph is sloping up to the right, and so is increasing.    Similarly, if , then the tangent line has negative slope, and so is decreasing.             Positive derivative implies increasing    If for all , then is increasing on .    If for all , then is decreasing on .    If for all , then is constant on .     In short,   Graphically, these statements are intuitively true. However, a proof requires the mean value theorem, which we will cover later on.    Finding Intervals of Increase and Decrease   Basic Examples     increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing: none      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:     More Polynomial Examples     increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:     Trigonometry Examples   on   increasing: , decreasing:    on   increasing: , decreasing:    on   increasing: , decreasing:    on   increasing: , decreasing:     More Examples     increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:    on   increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:     Advanced Examples     increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:     "
},
{
  "id": "subsec-increasing-decreasing-functions-4",
  "level": "2",
  "url": "sec-increasing-and-decreasing-functions.html#subsec-increasing-decreasing-functions-4",
  "type": "Definition",
  "number": "4.1.1",
  "title": "Increasing and decreasing functions.",
  "body": " Increasing and decreasing functions    A function is increasing if when increases, increases.    A function is decreasing if when increases, decreases.    "
},
{
  "id": "subsec-increasing-decreasing-functions-7",
  "level": "2",
  "url": "sec-increasing-and-decreasing-functions.html#subsec-increasing-decreasing-functions-7",
  "type": "Remark",
  "number": "4.1.2",
  "title": "",
  "body": " Increasing and decreasing come from the perspective of reading from left to right (or, with increasing ).  "
},
{
  "id": "subsec-increasing-decreasing-test-5",
  "level": "2",
  "url": "sec-increasing-and-decreasing-functions.html#subsec-increasing-decreasing-test-5",
  "type": "Theorem",
  "number": "4.1.3",
  "title": "Positive derivative implies increasing.",
  "body": " Positive derivative implies increasing    If for all , then is increasing on .    If for all , then is decreasing on .    If for all , then is constant on .    "
},
{
  "id": "subsec-finding-intervals-increase-decrease-2",
  "level": "2",
  "url": "sec-increasing-and-decreasing-functions.html#subsec-finding-intervals-increase-decrease-2",
  "type": "Exercise Group",
  "number": "4.1.4",
  "title": "Basic Examples.",
  "body": " Basic Examples     increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing: none      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:   "
},
{
  "id": "subsec-finding-intervals-increase-decrease-3",
  "level": "2",
  "url": "sec-increasing-and-decreasing-functions.html#subsec-finding-intervals-increase-decrease-3",
  "type": "Exercise Group",
  "number": "4.1.5",
  "title": "More Polynomial Examples.",
  "body": " More Polynomial Examples     increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:   "
},
{
  "id": "subsec-finding-intervals-increase-decrease-4",
  "level": "2",
  "url": "sec-increasing-and-decreasing-functions.html#subsec-finding-intervals-increase-decrease-4",
  "type": "Exercise Group",
  "number": "4.1.6",
  "title": "Trigonometry Examples.",
  "body": " Trigonometry Examples   on   increasing: , decreasing:    on   increasing: , decreasing:    on   increasing: , decreasing:    on   increasing: , decreasing:   "
},
{
  "id": "subsec-finding-intervals-increase-decrease-5",
  "level": "2",
  "url": "sec-increasing-and-decreasing-functions.html#subsec-finding-intervals-increase-decrease-5",
  "type": "Exercise Group",
  "number": "4.1.7",
  "title": "More Examples.",
  "body": " More Examples     increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:    on   increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:   "
},
{
  "id": "subsec-finding-intervals-increase-decrease-6",
  "level": "2",
  "url": "sec-increasing-and-decreasing-functions.html#subsec-finding-intervals-increase-decrease-6",
  "type": "Exercise Group",
  "number": "4.1.8",
  "title": "Advanced Examples.",
  "body": " Advanced Examples     increasing: , decreasing:      increasing: , decreasing:      increasing: , decreasing:   "
},
{
  "id": "sec-local-extrema-first-derivative-test",
  "level": "1",
  "url": "sec-local-extrema-first-derivative-test.html",
  "type": "Section",
  "number": "4.2",
  "title": "Local Extrema and the First Derivative Test",
  "body": " Local Extrema and the First Derivative Test    Finding Local Maxima\/Minima Examples   Polynomial Functions   For each function, find any local maxima or local minima, and intervals of increase and decrease.      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima: none      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: none, decreasing: , local maxima: none, local minima: none      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:     Rational and Transcendental Functions   For each function, find any local maxima or local minima, and intervals of increase and decrease.      increasing: , decreasing: , local maxima: , local minima: none    ,   increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: none, local maxima: none, local minima: none      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: none, local maxima: none, local minima: none      increasing: , decreasing: none, local maxima: none, local minima: none      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: , local minima:     Fractional Power Functions (Cusps and Vertical Tangents)   For each function, find any local maxima or local minima, and intervals of increase and decrease.      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: none, local maxima: none, local minima: none      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:     Radical Functions (Square Roots)   For each function, find any local maxima or local minima, and intervals of increase and decrease.      domain: , increasing: , decreasing: , local maxima: , local minima:      domain: , increasing: , decreasing: , local maxima: , local minima:      domain: , increasing: , decreasing: , local maxima: none, local minima:      domain: , increasing: , decreasing: , local maxima: none, local minima:      domain: , increasing: , decreasing: , local maxima: , local minima:     Trigonometric Functions   For each function, find any local maxima or local minima, and intervals of increase and decrease.    on   increasing: , decreasing: , local maxima: , local minima:    on   increasing: , decreasing: , local maxima: , local minima:     "
},
{
  "id": "project-polynomial-functions",
  "level": "2",
  "url": "sec-local-extrema-first-derivative-test.html#project-polynomial-functions",
  "type": "Exercise Group",
  "number": "4.2.1",
  "title": "Polynomial Functions.",
  "body": " Polynomial Functions   For each function, find any local maxima or local minima, and intervals of increase and decrease.      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima: none      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: none, decreasing: , local maxima: none, local minima: none      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:   "
},
{
  "id": "project-rational-transcendental-functions",
  "level": "2",
  "url": "sec-local-extrema-first-derivative-test.html#project-rational-transcendental-functions",
  "type": "Exercise Group",
  "number": "4.2.2",
  "title": "Rational and Transcendental Functions.",
  "body": " Rational and Transcendental Functions   For each function, find any local maxima or local minima, and intervals of increase and decrease.      increasing: , decreasing: , local maxima: , local minima: none    ,   increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: none, local maxima: none, local minima: none      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: none, local maxima: none, local minima: none      increasing: , decreasing: none, local maxima: none, local minima: none      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: , local minima:   "
},
{
  "id": "project-fractional-power-functions",
  "level": "2",
  "url": "sec-local-extrema-first-derivative-test.html#project-fractional-power-functions",
  "type": "Exercise Group",
  "number": "4.2.3",
  "title": "Fractional Power Functions (Cusps and Vertical Tangents).",
  "body": " Fractional Power Functions (Cusps and Vertical Tangents)   For each function, find any local maxima or local minima, and intervals of increase and decrease.      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: none, local maxima: none, local minima: none      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: none, local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:      increasing: , decreasing: , local maxima: , local minima:   "
},
{
  "id": "project-radical-functions",
  "level": "2",
  "url": "sec-local-extrema-first-derivative-test.html#project-radical-functions",
  "type": "Exercise Group",
  "number": "4.2.4",
  "title": "Radical Functions (Square Roots).",
  "body": " Radical Functions (Square Roots)   For each function, find any local maxima or local minima, and intervals of increase and decrease.      domain: , increasing: , decreasing: , local maxima: , local minima:      domain: , increasing: , decreasing: , local maxima: , local minima:      domain: , increasing: , decreasing: , local maxima: none, local minima:      domain: , increasing: , decreasing: , local maxima: none, local minima:      domain: , increasing: , decreasing: , local maxima: , local minima:   "
},
{
  "id": "project-trigonometric-functions",
  "level": "2",
  "url": "sec-local-extrema-first-derivative-test.html#project-trigonometric-functions",
  "type": "Exercise Group",
  "number": "4.2.5",
  "title": "Trigonometric Functions.",
  "body": " Trigonometric Functions   For each function, find any local maxima or local minima, and intervals of increase and decrease.    on   increasing: , decreasing: , local maxima: , local minima:    on   increasing: , decreasing: , local maxima: , local minima:   "
},
{
  "id": "sec-sketching-graphs-of-functions",
  "level": "1",
  "url": "sec-sketching-graphs-of-functions.html",
  "type": "Section",
  "number": "4.3",
  "title": "Sketching Graphs of Functions",
  "body": " Sketching Graphs of Functions    Examples   Polynomials   Sketch the graph of each function.     , .  increasing: , decreasing: , local maxima: none, local minima: , concave up: , concave down: none, inflection point(s): none.     , .  increasing: , decreasing: , local maxima: , local minima: , concave up: , concave down: , inflection point(s): .     , .  increasing: , decreasing: , local maxima: , local minima: , concave down: , concave up: , inflection point(s): .     , .  increasing: , decreasing: , local maxima: , local minima: , concave up: , concave down , inflection point(s): .     , .  -intercepts , -intercept: , increasing: , decreasing: , local minima: , local maxima: none, concave up: , concave down: , inflection point(s): .     Rational Functions (Vertical Asymptotes)   Sketch the graph of each function.     , .  domain: , -intercepts , -intercept: , increasing: , decreasing: none, local minima: none, local maxima: none, concave up: , concave down: .     , , .  domain: , -intercept: , -intercept: , vertical asymptote , horizontal asymptote , increasing , decreasing , local minima: , local maxima: none, concave down: , concave up: , inflection point: .     , .  domain: , -intercept , -intercept: , increasing: , decreasing: , local max: , local min: , concave up: , concave down: , inflection points: .     , .  domain , -intercept , -intercept: , vertical asymptote: , hole: , horizontal asymptote: , increasing: , decreasing: none, local minima: none, local maxima: none, concave up: , concave down: .     Trigonometric Functions   Sketch the graph of each function.    ,  , .  -intercepts , -intercept: , increasing: , decreasing: , local max: , local min: , concave down: , concave up: , inflection points: .    ,  , .  -intercepts , -intercept 3, decreasing: , increasing: , local min: , local maxima: none, concave down: , concave up: , inflection points: .    ,  , .  domain , -intercepts , -intercept 0, increasing , decreasing none, local minima none, local maxima none, concave down , concave up , inflection point .    ,  , .  domain , -intercepts , -intercept 0, increasing , decreasing , local maxima , local minima , concave down , concave up , inflection point .    ,  , .  increasing , decreasing none, local minima none, local maxima none, concave up , concave down , inflection point .    ,  , .  domain , -intercept , increasing , decreasing , local maxima , local minima , concave up , concave down , inflection points and .    ,  , .  -intercept 1, increasing: , decreasing: , local min: , local max: , concave down: , concave up: , inflection points: .     Vertical Tangents and Cusps   Sketch the graph of each function.     , .  domain , -intercepts , -intercept 0, increasing: , decreasing: , local minima: , local maxima: , concave up: , concave down: none.     , .  domain , -intercept , -intercept , decreasing , increasing , local minimum , concave down , concave up none, inflection points none.     , .  domain , -intercepts , -intercept 0, increasing: , decreasing: , local minima: , local maxima: , concave up: none, concave down: .     , .  domain , -intercepts , -intercept 0, increasing , decreasing , local maximum , local minimum , concave up , concave down , inflection point .     Slant Asymptotes   Sketch the graph of each function.     , .  domain: , -intercept: , -intercept: , vertical asymptote: , slant asymptote: , increasing , decreasing , local maxima , local minima , concave down , concave up .     , .  domain , -intercepts none, -intercept , vertical asymptote , slant asymptote , increasing , decreasing , local maxima , local minima , concave down , concave up .     , , .  domain , -intercepts , -intercept , vertical asymptote , slant asymptote , increasing , decreasing , local maximum , local minimum , concave down , concave up , inflection points none.     , .  domain , -intercepts none, -intercept , vertical asymptote , hole , slant asymptote , increasing , decreasing , local maxima , local minima none, concave down , concave up .     Polynomial and Rational Functions   Sketch the graph of each function.     , .  increasing: , decreasing: , local maxima: , local minima: , concave up: , concave down: , inflection point(s): .     , .  domain , -intercept , -intercept 0, horizontal asymptote , increasing , decreasing , local minima , local maxima , concave up , concave down , inflection points , , .     , .  domain , -intercept: 0, -intercept: 0, vertical asymptotes: , horizontal asymptote: , increasing: none, decreasing: , local maxima: none, local minima: none, concave up , concave down , inflection point .     , .  domain , -intercepts none, -intercept none, vertical asymptote , increasing , decreasing , local minima and , local maxima none, concave up , concave down none.     , .  domain , -intercepts: , -intercept: , increasing: , decreasing: , local minima: none, local maxima: , concave up: , concave down: , inflection point(s): none.     increasing: , decreasing: , local minima: , local maxima: , concave up: , concave down: , inflection point(s): .     Transcendental Functions   Sketch the graph of each function.     .  domain , -intercepts , -intercept 0, increasing on , decreasing: , local minimum: , local maximum: , concave up: , concave down: , inflection point: .     , .  domain , -intercepts none, -intercept 2, decreasing: , increasing: , local min: , local max: none, concave up: , concave down: none, inflection points: none.     , .  domain , -intercepts , -intercept none, increasing: , decreasing: , local minima: , local maxima: none, concave up: none, concave down: , inflection point(s): none.     , .  domain , -intercepts none, -intercept , decreasing: , increasing: , local min: , local max: none, concave up: , concave down: , inflection points: .     , .  domain , -intercepts none, -intercept , increasing: , decreasing: none, local minima: none, local maxima: none, concave up: , concave down: .     , .  domain , -intercepts , -intercept none, increasing: , decreasing: , local minima: none, local maxima: , concave up: , concave down: , inflection point(s): .     "
},
{
  "id": "project-polynomials",
  "level": "2",
  "url": "sec-sketching-graphs-of-functions.html#project-polynomials",
  "type": "Exercise Group",
  "number": "4.3.1",
  "title": "Polynomials.",
  "body": " Polynomials   Sketch the graph of each function.     , .  increasing: , decreasing: , local maxima: none, local minima: , concave up: , concave down: none, inflection point(s): none.     , .  increasing: , decreasing: , local maxima: , local minima: , concave up: , concave down: , inflection point(s): .     , .  increasing: , decreasing: , local maxima: , local minima: , concave down: , concave up: , inflection point(s): .     , .  increasing: , decreasing: , local maxima: , local minima: , concave up: , concave down , inflection point(s): .     , .  -intercepts , -intercept: , increasing: , decreasing: , local minima: , local maxima: none, concave up: , concave down: , inflection point(s): .   "
},
{
  "id": "project-rational-functions",
  "level": "2",
  "url": "sec-sketching-graphs-of-functions.html#project-rational-functions",
  "type": "Exercise Group",
  "number": "4.3.2",
  "title": "Rational Functions (Vertical Asymptotes).",
  "body": " Rational Functions (Vertical Asymptotes)   Sketch the graph of each function.     , .  domain: , -intercepts , -intercept: , increasing: , decreasing: none, local minima: none, local maxima: none, concave up: , concave down: .     , , .  domain: , -intercept: , -intercept: , vertical asymptote , horizontal asymptote , increasing , decreasing , local minima: , local maxima: none, concave down: , concave up: , inflection point: .     , .  domain: , -intercept , -intercept: , increasing: , decreasing: , local max: , local min: , concave up: , concave down: , inflection points: .     , .  domain , -intercept , -intercept: , vertical asymptote: , hole: , horizontal asymptote: , increasing: , decreasing: none, local minima: none, local maxima: none, concave up: , concave down: .   "
},
{
  "id": "project-graphing-trigonometric-functions",
  "level": "2",
  "url": "sec-sketching-graphs-of-functions.html#project-graphing-trigonometric-functions",
  "type": "Exercise Group",
  "number": "4.3.3",
  "title": "Trigonometric Functions.",
  "body": " Trigonometric Functions   Sketch the graph of each function.    ,  , .  -intercepts , -intercept: , increasing: , decreasing: , local max: , local min: , concave down: , concave up: , inflection points: .    ,  , .  -intercepts , -intercept 3, decreasing: , increasing: , local min: , local maxima: none, concave down: , concave up: , inflection points: .    ,  , .  domain , -intercepts , -intercept 0, increasing , decreasing none, local minima none, local maxima none, concave down , concave up , inflection point .    ,  , .  domain , -intercepts , -intercept 0, increasing , decreasing , local maxima , local minima , concave down , concave up , inflection point .    ,  , .  increasing , decreasing none, local minima none, local maxima none, concave up , concave down , inflection point .    ,  , .  domain , -intercept , increasing , decreasing , local maxima , local minima , concave up , concave down , inflection points and .    ,  , .  -intercept 1, increasing: , decreasing: , local min: , local max: , concave down: , concave up: , inflection points: .   "
},
{
  "id": "project-vertical-tangents",
  "level": "2",
  "url": "sec-sketching-graphs-of-functions.html#project-vertical-tangents",
  "type": "Exercise Group",
  "number": "4.3.4",
  "title": "Vertical Tangents and Cusps.",
  "body": " Vertical Tangents and Cusps   Sketch the graph of each function.     , .  domain , -intercepts , -intercept 0, increasing: , decreasing: , local minima: , local maxima: , concave up: , concave down: none.     , .  domain , -intercept , -intercept , decreasing , increasing , local minimum , concave down , concave up none, inflection points none.     , .  domain , -intercepts , -intercept 0, increasing: , decreasing: , local minima: , local maxima: , concave up: none, concave down: .     , .  domain , -intercepts , -intercept 0, increasing , decreasing , local maximum , local minimum , concave up , concave down , inflection point .   "
},
{
  "id": "project-slant-asymptotes",
  "level": "2",
  "url": "sec-sketching-graphs-of-functions.html#project-slant-asymptotes",
  "type": "Exercise Group",
  "number": "4.3.5",
  "title": "Slant Asymptotes.",
  "body": " Slant Asymptotes   Sketch the graph of each function.     , .  domain: , -intercept: , -intercept: , vertical asymptote: , slant asymptote: , increasing , decreasing , local maxima , local minima , concave down , concave up .     , .  domain , -intercepts none, -intercept , vertical asymptote , slant asymptote , increasing , decreasing , local maxima , local minima , concave down , concave up .     , , .  domain , -intercepts , -intercept , vertical asymptote , slant asymptote , increasing , decreasing , local maximum , local minimum , concave down , concave up , inflection points none.     , .  domain , -intercepts none, -intercept , vertical asymptote , hole , slant asymptote , increasing , decreasing , local maxima , local minima none, concave down , concave up .   "
},
{
  "id": "project-polynomial-rational-mixed",
  "level": "2",
  "url": "sec-sketching-graphs-of-functions.html#project-polynomial-rational-mixed",
  "type": "Exercise Group",
  "number": "4.3.6",
  "title": "Polynomial and Rational Functions.",
  "body": " Polynomial and Rational Functions   Sketch the graph of each function.     , .  increasing: , decreasing: , local maxima: , local minima: , concave up: , concave down: , inflection point(s): .     , .  domain , -intercept , -intercept 0, horizontal asymptote , increasing , decreasing , local minima , local maxima , concave up , concave down , inflection points , , .     , .  domain , -intercept: 0, -intercept: 0, vertical asymptotes: , horizontal asymptote: , increasing: none, decreasing: , local maxima: none, local minima: none, concave up , concave down , inflection point .     , .  domain , -intercepts none, -intercept none, vertical asymptote , increasing , decreasing , local minima and , local maxima none, concave up , concave down none.     , .  domain , -intercepts: , -intercept: , increasing: , decreasing: , local minima: none, local maxima: , concave up: , concave down: , inflection point(s): none.     increasing: , decreasing: , local minima: , local maxima: , concave up: , concave down: , inflection point(s): .   "
},
{
  "id": "project-transcendental-functions",
  "level": "2",
  "url": "sec-sketching-graphs-of-functions.html#project-transcendental-functions",
  "type": "Exercise Group",
  "number": "4.3.7",
  "title": "Transcendental Functions.",
  "body": " Transcendental Functions   Sketch the graph of each function.     .  domain , -intercepts , -intercept 0, increasing on , decreasing: , local minimum: , local maximum: , concave up: , concave down: , inflection point: .     , .  domain , -intercepts none, -intercept 2, decreasing: , increasing: , local min: , local max: none, concave up: , concave down: none, inflection points: none.     , .  domain , -intercepts , -intercept none, increasing: , decreasing: , local minima: , local maxima: none, concave up: none, concave down: , inflection point(s): none.     , .  domain , -intercepts none, -intercept , decreasing: , increasing: , local min: , local max: none, concave up: , concave down: , inflection points: .     , .  domain , -intercepts none, -intercept , increasing: , decreasing: none, local minima: none, local maxima: none, concave up: , concave down: .     , .  domain , -intercepts , -intercept none, increasing: , decreasing: , local minima: none, local maxima: , concave up: , concave down: , inflection point(s): .   "
},
{
  "id": "sec-lhopitals-rule",
  "level": "1",
  "url": "sec-lhopitals-rule.html",
  "type": "Section",
  "number": "5.1",
  "title": "L’Hopital’s Rule",
  "body": " L'Hopital's Rule    L'Hopital's Rule Summary   Determine if the limit is an indeterminate form, and if so, then what form it is.  If it's or , then apply L'Hopital's rule directly.  If it's (or ), flip one of the terms to convert it to or (whichever is more convenient).  If it's , then write it as one fraction first, and then continue.  If it's an indeterminate form with an exponent, like , , or , then first use logarithms.   Visually,      "
},
{
  "id": "sec-reverse-chain-rule",
  "level": "1",
  "url": "sec-reverse-chain-rule.html",
  "type": "Section",
  "number": "6.1",
  "title": "Reverse Chain Rule",
  "body": " Reverse Chain Rule   With integration, a common situation is when you recognize a basic function you know how to integrate, except the input has been replaced by something like , , or (a linear expression ). In these cases, the antiderivative has the same shape as usual, but you must make a small adjustment.   Integral of   Consider the integral,     We know that the integral of is , so we might guess that the integral of is . However, this is almost correct but not quite. Indeed, checking the antiderivative,   There is an extra factor of 3. When differentiating , we know that we'd basically differentiate as normal, and then multiply by the derivative of which is 3 (by the chain rule), and so the derivative is . Antiderivatives are like the reverse of derivatives, so instead, we need to divide by 3,   Checking the antiderivative, indeed,   which is the original function.     Integral of   Consider the integral,     Again, we know the integral of is , so we might guess that the integral of is . However, this is almost correct but not quite. We also have to divide the answer by 2, because differentiating would make an extra factor of 2 (from the chain rule). Then,   Checking the antiderivative verifies that this is correct,   which gives back the original function. Notice that the does not change the answer, because the derivative of a constant is 0.    In general, if there is a linear expression inside the function we are integrating, then we need to divide the answer by to correct for that extra constant factor when differentiating. More precisely, differentiating something with inside always leads to a factor of by the chain rule, so when we integrate we undo that factor by dividing by . The does not affect the factor because the derivative of a constant is 0. In short,    Integral of   Evaluate .    The antiderivative of is . Here we have instead of , so we integrate as normal and divide by the coefficient of , which is 2,      Basic Reverse Chain Rule Practice  Evaluate each integral.       The same idea applies to powers and logarithms.   Integral of   Evaluate .    This integral is of the form (a power), except with inside (a linear expression). So, we integrate as if it were , giving (by the power rule), and then divide by the coefficient of , which is ,      Integral of   Evaluate .    This integral is of the form , except with (a linear expression). The antiderivative of is , so we integrate as normal and divide by the coefficient of , which is ,      Integral of   Evaluate .    This integral is of the form , except with (a linear expression). The antiderivative of is , so we integrate as normal and divide by the coefficient of , which is 4,      Powers, Logarithms, and Trigonometric Integrals Practice  Evaluate each integral.           In general, we can summarize this rule,   Reverse Chain Rule (Linear Inside Rule)  If , then .   Here, means that there is some existing integral rule that we know for , and is the antiderivative of . Then, if we have instead of (in other words, instead of just ), we can integrate as normal to get , and then divide by to correct for the chain rule. For example,    This rule only works when the inner function is linear (in other words, of the form ), because the derivative of a linear function is a constant. For an inner function that isn't linear, this shortcut does not apply. For example, for , we cannot just integrate as normal and divide by the derivative of which is to get ,   This is because when we differentiate , we have to use the product rule, and we will get something more complicated than just , so this is not the correct antiderivative. We will learn how to integrate some more complicated functions later.     Examples   Reverse Chain Rule Practice  Evaluate each integral.             Recall that .      Recall that .        "
},
{
  "id": "sec-reverse-chain-rule-2-2",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-2",
  "type": "Example",
  "number": "6.1.1",
  "title": "Integral of <span class=\"process-math\">\\(e^{3x}\\)<\/span>.",
  "body": " Integral of   Consider the integral,     We know that the integral of is , so we might guess that the integral of is . However, this is almost correct but not quite. Indeed, checking the antiderivative,   There is an extra factor of 3. When differentiating , we know that we'd basically differentiate as normal, and then multiply by the derivative of which is 3 (by the chain rule), and so the derivative is . Antiderivatives are like the reverse of derivatives, so instead, we need to divide by 3,   Checking the antiderivative, indeed,   which is the original function.   "
},
{
  "id": "sec-reverse-chain-rule-2-3",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-3",
  "type": "Example",
  "number": "6.1.2",
  "title": "Integral of <span class=\"process-math\">\\(\\sin{(2x + 5)}\\)<\/span>.",
  "body": " Integral of   Consider the integral,     Again, we know the integral of is , so we might guess that the integral of is . However, this is almost correct but not quite. We also have to divide the answer by 2, because differentiating would make an extra factor of 2 (from the chain rule). Then,   Checking the antiderivative verifies that this is correct,   which gives back the original function. Notice that the does not change the answer, because the derivative of a constant is 0.   "
},
{
  "id": "sec-reverse-chain-rule-2-6",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-6",
  "type": "Example",
  "number": "6.1.3",
  "title": "Integral of <span class=\"process-math\">\\(\\sec^2(2x)\\)<\/span>.",
  "body": " Integral of   Evaluate .    The antiderivative of is . Here we have instead of , so we integrate as normal and divide by the coefficient of , which is 2,    "
},
{
  "id": "sec-reverse-chain-rule-2-7",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-7",
  "type": "Exercise Group",
  "number": "6.1.4",
  "title": "Basic Reverse Chain Rule Practice.",
  "body": " Basic Reverse Chain Rule Practice  Evaluate each integral.      "
},
{
  "id": "sec-reverse-chain-rule-2-9",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-9",
  "type": "Example",
  "number": "6.1.5",
  "title": "Integral of <span class=\"process-math\">\\((1-2x)^9\\)<\/span>.",
  "body": " Integral of   Evaluate .    This integral is of the form (a power), except with inside (a linear expression). So, we integrate as if it were , giving (by the power rule), and then divide by the coefficient of , which is ,    "
},
{
  "id": "sec-reverse-chain-rule-2-10",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-10",
  "type": "Example",
  "number": "6.1.6",
  "title": "Integral of <span class=\"process-math\">\\(\\frac{1}{5-3x}\\)<\/span>.",
  "body": " Integral of   Evaluate .    This integral is of the form , except with (a linear expression). The antiderivative of is , so we integrate as normal and divide by the coefficient of , which is ,    "
},
{
  "id": "sec-reverse-chain-rule-2-11",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-11",
  "type": "Example",
  "number": "6.1.7",
  "title": "Integral of <span class=\"process-math\">\\(\\sqrt{1+4x}\\)<\/span>.",
  "body": " Integral of   Evaluate .    This integral is of the form , except with (a linear expression). The antiderivative of is , so we integrate as normal and divide by the coefficient of , which is 4,    "
},
{
  "id": "sec-reverse-chain-rule-2-12",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-12",
  "type": "Exercise Group",
  "number": "6.1.8",
  "title": "Powers, Logarithms, and Trigonometric Integrals Practice.",
  "body": " Powers, Logarithms, and Trigonometric Integrals Practice  Evaluate each integral.          "
},
{
  "id": "thm-reverse-chain-rule",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#thm-reverse-chain-rule",
  "type": "Theorem",
  "number": "6.1.9",
  "title": "Reverse Chain Rule (Linear Inside Rule).",
  "body": " Reverse Chain Rule (Linear Inside Rule)  If , then .  "
},
{
  "id": "sec-reverse-chain-rule-2-17",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#sec-reverse-chain-rule-2-17",
  "type": "Remark",
  "number": "6.1.10",
  "title": "",
  "body": " This rule only works when the inner function is linear (in other words, of the form ), because the derivative of a linear function is a constant. For an inner function that isn't linear, this shortcut does not apply. For example, for , we cannot just integrate as normal and divide by the derivative of which is to get ,   This is because when we differentiate , we have to use the product rule, and we will get something more complicated than just , so this is not the correct antiderivative. We will learn how to integrate some more complicated functions later.  "
},
{
  "id": "subsec-rcr-examples-2",
  "level": "2",
  "url": "sec-reverse-chain-rule.html#subsec-rcr-examples-2",
  "type": "Exercise Group",
  "number": "6.1.11",
  "title": "Reverse Chain Rule Practice.",
  "body": " Reverse Chain Rule Practice  Evaluate each integral.             Recall that .      Recall that .      "
},
{
  "id": "sec-integration-by-substitution",
  "level": "1",
  "url": "sec-integration-by-substitution.html",
  "type": "Section",
  "number": "6.2",
  "title": "Integration by Substitution",
  "body": " Integration by Substitution   Previously, we saw how to integrate functions of the form by integrating as normal and dividing by (the reverse chain rule). Integration by substitution generalizes this idea to handle any composite function, not just linear ones.   Substitution with a Power   Evaluate     The expression could be expanded, allowing us to use the power rule, but it would be a lot of work.  Instead, it turns out we can use substitution. We will define a new variable, named , in terms of the original variable . In particular, let (the expression inside the power). This means the integral will be,   We also need to replace and with something in terms of . To do this, we compute , which is the derivative of with respect to times . We have,   (You may recall that and are called differentials). This means we can replace with , and is exactly what we have left in our integral. Then,   This is a new integral in terms of (only), which we can evaluate using the power rule. We have,   Finally, we substitute back , to express our final answer in terms of the original variable ,      Substitution with an Exponential   Evaluate     Here, it turns out that letting works well. This is because then, , which is exactly what we have left in our integral. Then, substituting,     In general, a good guideline is to let be the inner function in a composition. For it to work, the derivative of the inner function must also be there in the integrand. This allows us to transform the integral into an easier integral.   Exact Match Substitutions  Evaluate each integral.           Substitution with a Logarithm   Evaluate .    Notice that the inner function is , and its derivative is , which is also in the integrand. Let , so . Then,      Substitution with a Trigonometric Power   Evaluate .    Notice that the inner function is (recall that means ), and its derivative is , which is also in the integrand. Let , so . Then,     Sometimes, the derivative of the inner function is not exactly there in the integrand, but it's basically the same, except for a different number. In these cases, we can still use substitution.   Adjusting for a Constant Factor   Evaluate .    Notice that the inner function is , and its derivative is , and is present in the integrand (but not a 3). Let , so . We have left over in the integral, so we can solve for that,   Then,      Adjusting with Multiplication   Evaluate     Notice that the inner function is , and its derivative is , and is present in the integrand (which is almost , but with a 6 instead of a 2). Let , so . Then, to get , we can multiply both sides by 3,   Then,      Substitution Producing a Logarithm   Evaluate .    Here, there doesn't seem to be an inner function. However, the derivative of the entire denominator is , which is exactly what we have in the integrand. Let , so . Then,   For the final answer, we can drop the absolute value, because is always positive. Then,      Substitution with a Nested Logarithm   Evaluate     Here, there again doesn't seem to be an inner function. However, in the denominator there is , and its derivative is , which is also in the integrand. Let , so . Then,     Sometimes, after performing a substitution, there is still left in the integrand. In some of these cases, we can substitute it as well.   Substitution with Remaining x   Evaluate .    The inner function is , so let , so .   After substituting, there is still an , that isn't captured by the . However, from , we can isolate , to get . Then, we can substitute that as well, to get it entirely in terms of ,      Substitution with Solving for x   Evaluate .    Let , so ,   We need to replace , using to isolate for to get . Substituting,      Solve-for-x Substitutions  Evaluate each integral.             Summary of Integration by Substitution  In summary, to use integration by substitution:   Choose a substitution .  Take the derivative to get .  Substitute and , to get an integral in terms of the new variable only.  Evaluate the integral, using antiderivative rules.  Substitute back , to express the final answer in terms of the original variable . Don't forget to add for the constant of integration.   The most challenging part of integration by substitution is choosing the right substitution . It is somewhat an art, because there isn't one straightforward rule that works in every scenario. Sometimes, you will choose the wrong , and that's okay, because you can always try a different substitution if the first one doesn't work out.   Your final answer should always be in terms of , not . The variable is just a temporary variable to help you evaluate the integral, and shouldn't be part of the final answer. A common mistake is forgetting to substitute back to at the end, and leaving the answer in terms of .     Principles for Choosing  Here are some guidelines for choosing the right .    Look for the inner function , and let be that inner function. Here are some common patterns:   Expression inside a power If you see , try .  Inside a function If you see , , or , try .  Entire denominator If you see , try .  Under a root If you see , try .   In general, for a composition , try .   When in doubt, try the most complicated part . If no inside is immediately obvious, try letting be the most complicated piece of the integrand.   If there is a function and its derivative , try letting be the function. For example,   If you see and , try .  If you see and , try .  If you see and , try .    If still remains after substituting , solve for in terms of and substitute that as well. This works especially well when is a linear function of .    Sometimes, especially for more complicated integrals, multiple choices of can lead to different-looking but equivalent answers, which are both corect. For example, can be solved with or , yielding and , respectively. These differ by a constant, so both are correct.     Examples   Straightforward Substitutions  Evaluate each integral.                    Compositions  Evaluate each integral.                  Advanced Compositions  Evaluate each integral.                   Challenging Substitutions  Evaluate each integral.                     Integration by Substitution in General  Now that we have seen how substitution works in practice, let's analyze why. In fact, integration by substitution is the integral version of the chain rule (for derivatives). Recall that the chain rule says that the derivative of a composite function is,   Equivalently, this says that is an antiderivative of , or in other words,   This is what we did with substitution. We let , so . Then,    Integration by substitution is more of a tool for determining indefinite integrals, rather than a theorem. After practicing a lot of substitution, you could do the simpler ones just mentally by inspection (in other words, educated guessing), without explicitly substituting , converting everything to , integrating in , and converting back. For example,   can be seen to be (after some practice with this technique),   Because the derivative is which is exactly what we have, so it's like . However, you should probably write out the steps to show your work.    Integration by substitution is very sensitive to changes in the integrand, in that, small changes in the integrand can transform a simple problem that is able to be evaluated using integration by substitution, to an integral which is extremely difficult or even impossible. For example,   is a simple integral that can be evaluated using substitution (using ), but,   is a very difficult integral, that actually can't be evaluated using any technique that we learn in this course. This is because the derivative of is , which is exactly what we have in the first integral, but not in the second integral. In general, all integration techniques are very sensitive to changes in the integrand.    "
},
{
  "id": "sec-integration-by-substitution-2-2",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-2",
  "type": "Example",
  "number": "6.2.1",
  "title": "Substitution with a Power.",
  "body": " Substitution with a Power   Evaluate     The expression could be expanded, allowing us to use the power rule, but it would be a lot of work.  Instead, it turns out we can use substitution. We will define a new variable, named , in terms of the original variable . In particular, let (the expression inside the power). This means the integral will be,   We also need to replace and with something in terms of . To do this, we compute , which is the derivative of with respect to times . We have,   (You may recall that and are called differentials). This means we can replace with , and is exactly what we have left in our integral. Then,   This is a new integral in terms of (only), which we can evaluate using the power rule. We have,   Finally, we substitute back , to express our final answer in terms of the original variable ,    "
},
{
  "id": "sec-integration-by-substitution-2-3",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-3",
  "type": "Example",
  "number": "6.2.2",
  "title": "Substitution with an Exponential.",
  "body": " Substitution with an Exponential   Evaluate     Here, it turns out that letting works well. This is because then, , which is exactly what we have left in our integral. Then, substituting,    "
},
{
  "id": "sec-integration-by-substitution-2-5",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-5",
  "type": "Exercise Group",
  "number": "6.2.3",
  "title": "Exact Match Substitutions.",
  "body": " Exact Match Substitutions  Evaluate each integral.         "
},
{
  "id": "sec-integration-by-substitution-2-6",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-6",
  "type": "Example",
  "number": "6.2.4",
  "title": "Substitution with a Logarithm.",
  "body": " Substitution with a Logarithm   Evaluate .    Notice that the inner function is , and its derivative is , which is also in the integrand. Let , so . Then,    "
},
{
  "id": "sec-integration-by-substitution-2-7",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-7",
  "type": "Example",
  "number": "6.2.5",
  "title": "Substitution with a Trigonometric Power.",
  "body": " Substitution with a Trigonometric Power   Evaluate .    Notice that the inner function is (recall that means ), and its derivative is , which is also in the integrand. Let , so . Then,    "
},
{
  "id": "sec-integration-by-substitution-2-9",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-9",
  "type": "Example",
  "number": "6.2.6",
  "title": "Adjusting for a Constant Factor.",
  "body": " Adjusting for a Constant Factor   Evaluate .    Notice that the inner function is , and its derivative is , and is present in the integrand (but not a 3). Let , so . We have left over in the integral, so we can solve for that,   Then,    "
},
{
  "id": "sec-integration-by-substitution-2-10",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-10",
  "type": "Example",
  "number": "6.2.7",
  "title": "Adjusting with Multiplication.",
  "body": " Adjusting with Multiplication   Evaluate     Notice that the inner function is , and its derivative is , and is present in the integrand (which is almost , but with a 6 instead of a 2). Let , so . Then, to get , we can multiply both sides by 3,   Then,    "
},
{
  "id": "sec-integration-by-substitution-2-11",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-11",
  "type": "Example",
  "number": "6.2.8",
  "title": "Substitution Producing a Logarithm.",
  "body": " Substitution Producing a Logarithm   Evaluate .    Here, there doesn't seem to be an inner function. However, the derivative of the entire denominator is , which is exactly what we have in the integrand. Let , so . Then,   For the final answer, we can drop the absolute value, because is always positive. Then,    "
},
{
  "id": "sec-integration-by-substitution-2-12",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-12",
  "type": "Example",
  "number": "6.2.9",
  "title": "Substitution with a Nested Logarithm.",
  "body": " Substitution with a Nested Logarithm   Evaluate     Here, there again doesn't seem to be an inner function. However, in the denominator there is , and its derivative is , which is also in the integrand. Let , so . Then,    "
},
{
  "id": "sec-integration-by-substitution-2-14",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-14",
  "type": "Example",
  "number": "6.2.10",
  "title": "Substitution with Remaining x.",
  "body": " Substitution with Remaining x   Evaluate .    The inner function is , so let , so .   After substituting, there is still an , that isn't captured by the . However, from , we can isolate , to get . Then, we can substitute that as well, to get it entirely in terms of ,    "
},
{
  "id": "sec-integration-by-substitution-2-15",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-15",
  "type": "Example",
  "number": "6.2.11",
  "title": "Substitution with Solving for x.",
  "body": " Substitution with Solving for x   Evaluate .    Let , so ,   We need to replace , using to isolate for to get . Substituting,    "
},
{
  "id": "sec-integration-by-substitution-2-16",
  "level": "2",
  "url": "sec-integration-by-substitution.html#sec-integration-by-substitution-2-16",
  "type": "Exercise Group",
  "number": "6.2.12",
  "title": "Solve-for-x Substitutions.",
  "body": " Solve-for-x Substitutions  Evaluate each integral.          "
},
{
  "id": "subsec-sub-summary-5",
  "level": "2",
  "url": "sec-integration-by-substitution.html#subsec-sub-summary-5",
  "type": "Remark",
  "number": "6.2.13",
  "title": "",
  "body": " Your final answer should always be in terms of , not . The variable is just a temporary variable to help you evaluate the integral, and shouldn't be part of the final answer. A common mistake is forgetting to substitute back to at the end, and leaving the answer in terms of .  "
},
{
  "id": "subsec-choosing-u-4",
  "level": "2",
  "url": "sec-integration-by-substitution.html#subsec-choosing-u-4",
  "type": "Remark",
  "number": "6.2.14",
  "title": "",
  "body": " Sometimes, especially for more complicated integrals, multiple choices of can lead to different-looking but equivalent answers, which are both corect. For example, can be solved with or , yielding and , respectively. These differ by a constant, so both are correct.  "
},
{
  "id": "subsec-sub-examples-2",
  "level": "2",
  "url": "sec-integration-by-substitution.html#subsec-sub-examples-2",
  "type": "Exercise Group",
  "number": "6.2.15",
  "title": "Straightforward Substitutions.",
  "body": " Straightforward Substitutions  Evaluate each integral.                  "
},
{
  "id": "subsec-sub-examples-3",
  "level": "2",
  "url": "sec-integration-by-substitution.html#subsec-sub-examples-3",
  "type": "Exercise Group",
  "number": "6.2.16",
  "title": "Compositions.",
  "body": " Compositions  Evaluate each integral.                "
},
{
  "id": "subsec-sub-examples-4",
  "level": "2",
  "url": "sec-integration-by-substitution.html#subsec-sub-examples-4",
  "type": "Exercise Group",
  "number": "6.2.17",
  "title": "Advanced Compositions.",
  "body": " Advanced Compositions  Evaluate each integral.                 "
},
{
  "id": "subsec-sub-examples-5",
  "level": "2",
  "url": "sec-integration-by-substitution.html#subsec-sub-examples-5",
  "type": "Exercise Group",
  "number": "6.2.18",
  "title": "Challenging Substitutions.",
  "body": " Challenging Substitutions  Evaluate each integral.                  "
},
{
  "id": "subsec-sub-general-8",
  "level": "2",
  "url": "sec-integration-by-substitution.html#subsec-sub-general-8",
  "type": "Remark",
  "number": "6.2.19",
  "title": "",
  "body": " Integration by substitution is more of a tool for determining indefinite integrals, rather than a theorem. After practicing a lot of substitution, you could do the simpler ones just mentally by inspection (in other words, educated guessing), without explicitly substituting , converting everything to , integrating in , and converting back. For example,   can be seen to be (after some practice with this technique),   Because the derivative is which is exactly what we have, so it's like . However, you should probably write out the steps to show your work.  "
},
{
  "id": "subsec-sub-general-9",
  "level": "2",
  "url": "sec-integration-by-substitution.html#subsec-sub-general-9",
  "type": "Remark",
  "number": "6.2.20",
  "title": "",
  "body": " Integration by substitution is very sensitive to changes in the integrand, in that, small changes in the integrand can transform a simple problem that is able to be evaluated using integration by substitution, to an integral which is extremely difficult or even impossible. For example,   is a simple integral that can be evaluated using substitution (using ), but,   is a very difficult integral, that actually can't be evaluated using any technique that we learn in this course. This is because the derivative of is , which is exactly what we have in the first integral, but not in the second integral. In general, all integration techniques are very sensitive to changes in the integrand.  "
},
{
  "id": "sec-integrals-of-trig-functions",
  "level": "1",
  "url": "sec-integrals-of-trig-functions.html",
  "type": "Section",
  "number": "6.3",
  "title": "Integrals of Trigonometric Functions",
  "body": " Integrals of Trigonometric Functions   In this section, we explore the integrals (antiderivatives) of various trigonometric functions. First, recall the antiderivative of sine and cosine,   The integrals of the other trigonometric functions are somewhat more complicated, and require using substitution. First, here are all of them together,   You may get a formula sheet on your final exam with these formulas, or you may be expected to memorize them (or derive them if needed).   A pattern that can help you memorize these antiderivatives, is that the antiderivative of the co functions (cosine, cosecant, cotangent) are similar to their corresponding non-co functions (sine, secant, tangent), except,   They have the opposite sign (so if the non-co function has a positive sign, the co function has a negative sign, and vice versa).   They have similar function parts, but flipped , in that non-co functions become co functions, and co becomes non-co. In particular,    integral of...  non-co-function   co-function                           Integrals of Tangent, Secant, Cosecant, and Cotangent   Integral of Tangent       Note that these two antiderivatives are equivalent, because,     Deriving the Integral of Tangent  To integrate , recall that . We can rewrite it as , and use substitution,   Notice that there is in the denominator, and its derivative is in the numerator (except with a negative sign), so we can use substitution. Then,   Then,     Integral of Secant       Deriving the Integral of Secant  There are multiple ways to integrate , but the most common way is to use a very special trick, of multiplying the numerator and denominator by ,   It turns out that this allows us to use substitution, because there is in the denominator, and its derivative is , which is exactly what is in the numerator. Then,   Then,     Integral of Cosecant       Deriving the Integral of Cosecant  To integrate , we can use the same trick as secant, but this time multiplying the numerator and denominator by ,   Again, this allows us to use substitution, because there is in the denominator, and its derivative is , which is what is in the numerator (except with a negative sign). Then,   Then,     Integral of Cotangent       Note that these two antiderivatives are equivalent, because,     Deriving the Integral of Cotangent  To integrate , it is similar to . We can rewrite it as , and use substitution,   Then,   Then,      Integral of and  Two important trig integrals that come up often are and .   Integrals of Squared Sine and Cosine      These integrals show up often enough that they are helpful to memorize, or at least memorize the method of deriving them.   Integral of   Consider,     Unfortunately, there is no simple substitution that can be used to evaluate this integral (like, for example, ). Also, you can't just integrate as if it were 2 functions multiplied together,,   Instead, we have to use a particular trigonometric identity, called the power-reducing identities. There are 2 of them, one for cosine and one for sine,   As their name suggests, these identities express and (cosine and sine to the 2nd power) in terms of , which is to the 1st power.  These identities can be derived from the double-angle identities for cosine,   If you solve the first equation to isolate for , and the second equation for , you get the power-reducing identities.  Using these identities, we can evaluate the integral of ,   Further, the double-angle identity can be used to rewrite the antiderivative in terms of only single angles ,     The integral of can be evaluated in the same way, using the other power-reducing identity,   Integral of   Consider the integral,     Use the power-reducing identity for sine ,   Again, we can use the double-angle identity to rewrite the antiderivative in terms of only single angles ,     For reference, here are the power-reducing identities again,   You may get these identities on your formula sheet for your exams, or you may need to memorize them.    Examples   Basic Trigonometric Integrals Practice  Evaluate each integral.  Expand, and use the formula for .  Multiply the numerator and denominator by , and split the fraction.  Split the fraction into .  Expand, and use .  Distribute; use and .  Rewrite as and use .    More Trigonometric Integrals Practice  Evaluate each integral.  Multiply numerator and denominator by , and use .  Multiply numerator and denominator by , and use .  Use the sine addition formula .  Rewrite as , then multiply by the conjugate .  Expand, and use and .    "
},
{
  "id": "sec-integrals-of-trig-functions-2-6",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#sec-integrals-of-trig-functions-2-6",
  "type": "Remark",
  "number": "6.3.1",
  "title": "",
  "body": " A pattern that can help you memorize these antiderivatives, is that the antiderivative of the co functions (cosine, cosecant, cotangent) are similar to their corresponding non-co functions (sine, secant, tangent), except,   They have the opposite sign (so if the non-co function has a positive sign, the co function has a negative sign, and vice versa).   They have similar function parts, but flipped , in that non-co functions become co functions, and co becomes non-co. In particular,    integral of...  non-co-function   co-function                        "
},
{
  "id": "thm-integral-tangent",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#thm-integral-tangent",
  "type": "Theorem",
  "number": "6.3.2",
  "title": "Integral of Tangent.",
  "body": " Integral of Tangent     "
},
{
  "id": "subsec-integrals-tan-sec-csc-cot-3",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-integrals-tan-sec-csc-cot-3",
  "type": "Remark",
  "number": "6.3.3",
  "title": "",
  "body": " Note that these two antiderivatives are equivalent, because,   "
},
{
  "id": "subsec-integrals-tan-sec-csc-cot-4",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-integrals-tan-sec-csc-cot-4",
  "type": "Example",
  "number": "6.3.4",
  "title": "Deriving the Integral of Tangent.",
  "body": " Deriving the Integral of Tangent  To integrate , recall that . We can rewrite it as , and use substitution,   Notice that there is in the denominator, and its derivative is in the numerator (except with a negative sign), so we can use substitution. Then,   Then,   "
},
{
  "id": "thm-integral-secant",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#thm-integral-secant",
  "type": "Theorem",
  "number": "6.3.5",
  "title": "Integral of Secant.",
  "body": " Integral of Secant     "
},
{
  "id": "subsec-integrals-tan-sec-csc-cot-6",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-integrals-tan-sec-csc-cot-6",
  "type": "Example",
  "number": "6.3.6",
  "title": "Deriving the Integral of Secant.",
  "body": " Deriving the Integral of Secant  There are multiple ways to integrate , but the most common way is to use a very special trick, of multiplying the numerator and denominator by ,   It turns out that this allows us to use substitution, because there is in the denominator, and its derivative is , which is exactly what is in the numerator. Then,   Then,   "
},
{
  "id": "thm-integral-cosecant",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#thm-integral-cosecant",
  "type": "Theorem",
  "number": "6.3.7",
  "title": "Integral of Cosecant.",
  "body": " Integral of Cosecant     "
},
{
  "id": "subsec-integrals-tan-sec-csc-cot-8",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-integrals-tan-sec-csc-cot-8",
  "type": "Example",
  "number": "6.3.8",
  "title": "Deriving the Integral of Cosecant.",
  "body": " Deriving the Integral of Cosecant  To integrate , we can use the same trick as secant, but this time multiplying the numerator and denominator by ,   Again, this allows us to use substitution, because there is in the denominator, and its derivative is , which is what is in the numerator (except with a negative sign). Then,   Then,   "
},
{
  "id": "thm-integral-cotangent",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#thm-integral-cotangent",
  "type": "Theorem",
  "number": "6.3.9",
  "title": "Integral of Cotangent.",
  "body": " Integral of Cotangent     "
},
{
  "id": "subsec-integrals-tan-sec-csc-cot-10",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-integrals-tan-sec-csc-cot-10",
  "type": "Remark",
  "number": "6.3.10",
  "title": "",
  "body": " Note that these two antiderivatives are equivalent, because,   "
},
{
  "id": "subsec-integrals-tan-sec-csc-cot-11",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-integrals-tan-sec-csc-cot-11",
  "type": "Example",
  "number": "6.3.11",
  "title": "Deriving the Integral of Cotangent.",
  "body": " Deriving the Integral of Cotangent  To integrate , it is similar to . We can rewrite it as , and use substitution,   Then,   Then,   "
},
{
  "id": "thm-integrals-sin2-cos2",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#thm-integrals-sin2-cos2",
  "type": "Theorem",
  "number": "6.3.12",
  "title": "Integrals of Squared Sine and Cosine.",
  "body": " Integrals of Squared Sine and Cosine     "
},
{
  "id": "subsec-integrals-sin2-cos2-5",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-integrals-sin2-cos2-5",
  "type": "Example",
  "number": "6.3.13",
  "title": "Integral of <span class=\"process-math\">\\(\\cos^2{x}\\)<\/span>.",
  "body": " Integral of   Consider,     Unfortunately, there is no simple substitution that can be used to evaluate this integral (like, for example, ). Also, you can't just integrate as if it were 2 functions multiplied together,,   Instead, we have to use a particular trigonometric identity, called the power-reducing identities. There are 2 of them, one for cosine and one for sine,   As their name suggests, these identities express and (cosine and sine to the 2nd power) in terms of , which is to the 1st power.  These identities can be derived from the double-angle identities for cosine,   If you solve the first equation to isolate for , and the second equation for , you get the power-reducing identities.  Using these identities, we can evaluate the integral of ,   Further, the double-angle identity can be used to rewrite the antiderivative in terms of only single angles ,    "
},
{
  "id": "subsec-integrals-sin2-cos2-7",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-integrals-sin2-cos2-7",
  "type": "Example",
  "number": "6.3.14",
  "title": "Integral of <span class=\"process-math\">\\(\\sin^2{x}\\)<\/span>.",
  "body": " Integral of   Consider the integral,     Use the power-reducing identity for sine ,   Again, we can use the double-angle identity to rewrite the antiderivative in terms of only single angles ,    "
},
{
  "id": "subsec-trig-integrals-examples-2",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-trig-integrals-examples-2",
  "type": "Exercise Group",
  "number": "6.3.15",
  "title": "Basic Trigonometric Integrals Practice.",
  "body": " Basic Trigonometric Integrals Practice  Evaluate each integral.  Expand, and use the formula for .  Multiply the numerator and denominator by , and split the fraction.  Split the fraction into .  Expand, and use .  Distribute; use and .  Rewrite as and use .  "
},
{
  "id": "subsec-trig-integrals-examples-3",
  "level": "2",
  "url": "sec-integrals-of-trig-functions.html#subsec-trig-integrals-examples-3",
  "type": "Exercise Group",
  "number": "6.3.16",
  "title": "More Trigonometric Integrals Practice.",
  "body": " More Trigonometric Integrals Practice  Evaluate each integral.  Multiply numerator and denominator by , and use .  Multiply numerator and denominator by , and use .  Use the sine addition formula .  Rewrite as , then multiply by the conjugate .  Expand, and use and .  "
},
{
  "id": "sec-integration-by-parts",
  "level": "1",
  "url": "sec-integration-by-parts.html",
  "type": "Section",
  "number": "6.4",
  "title": "Integration by Parts",
  "body": " Integration by Parts   Integration by parts (IBP) is another useful technique for evaluating integrals, especially when the integrand is a product of two different types of functions (i.e. 2 functions multiplied together).   When to Use Integration by Parts  For example, integration by parts is useful for:     times exponential  times logarithm  times sine  exponential times sine    IBP is essentially a formula, which says,   It is typically written using differential notation as,   So, is basically the derivative of , and is the derivative of . This formula is used from left to right:   The original integral is of the form (2 things multiplied together)  Then we rewrite it as   And if we do it right, the remaining integral will be easier than the original integral.   In this way, this step only solves part of the original integral. This is why it's called integration by parts .   Evaluating   Consider the integral,     The idea is to break up the integral into two parts, and , such that,   can be integrated easily, and doesn't become more complicated  can be differentiated easily, and its derivative is simpler than itself   In this case, it turns out we should choose and . Then, we can compute and ,         Then, the integral can be rewritten as ,   Therefore,     In general, a good guideline is for choosing and is,   Choose such that its derivative is more simple than itself.  Choose so it can be easily integrated , and when integrated, either becomes simpler or at least not more complicated.    Evaluating   Consider the integral,     We can choose and , because the derivative of is which is simpler than itself ( has no weird function , it just involves ), and because can be easily integrated to . Then,         Then,     Some integrals require using integration by parts multiple times.   Evaluating   Consider the integral,     We can choose and , because the derivative of is which is simpler than itself, and because can be easily integrated to . Then,         Then,   The new integral is less complicated because the power of decreased by one (from 2 to 1). Then, we can use IBP again for ,         Then,      Evaluating   Consider the integral,     Choose and , because the derivative of is which is simpler than itself, and because can be easily integrated to itself. Then,         Then,   The new integral is simpler because the power of decreased by one. Using IBP again,            Each time you use IBP, the power of the polynomial decreases by one, until it eventually reaches 0. This is what makes IBP a useful technique for integrating products of polynomials and other functions.  From the previous examples, we can see that IBP is often useful when the integral is a product of 2 different types of functions.    Evaluating  Evaluate the integral .     Integral of Natural Logarithm  Integration by parts can be used to find the antiderivative of the natural logarithm function .   Evaluating   Consider the integral,     At first, does not look like a product of functions, however, we can think of it as , and choose and . The derivative of is which is simpler than itself, and 1 can be easily integrated to . Then,         Then,     In summary,     Cyclic Examples (Product of Exponential and Trig)   Evaluating   Consider the integral,     Here, it turns out that we could choose either or to be or , and both would work. This is because the derivative and integral of is , and the derivative and integral of is or , so both of them are basically the same in terms of complexity. In this case, we will choose and . Then,         Then,   The second integral is similar to the first except that it has instead of . To evaluate it, we use IBP again,          The resulting integral is actually the same as the original integral we started with. This means that, like an equation, we can add the integral to both sides, and collect them together as like terms on the left-hand side,   Then, to solve for the desired integral, divide both sides by 2, and also finally add the constant of integration,      Evaluating  Evaluate the integral .      Integration by Parts for Definite Integrals  For definite integrals, you also have to evaluate the term at the limits of integration. Otherwise, it is very similar.    Evaluating   Evaluate the integral,            Then,       Summary of Integration by Parts  In summary,   A mnemonic to remember the IBP formula is u ltra- v iolet v oo doo .   Note that integration by parts is a place-holder formula , in that the variables and are just place-holders for the functions we choose, and they are not new variables that we are substituting into the integral.  In contrast, recall that with substitution, the integral is transformed from to an integral in another variable .  With integration by parts, we do not substitute or , but instead just use the formula as a pattern to replace the given integral with an equivalent integral, still in terms of . In this way, you don't have to worry about changing the limits of integration for definite integrals.    With integration by parts, you don't have to worry about the constant of integration until the final answer. That is, when integrating to get , we do not need to include a constant of integration , because there will be a constant introduced by the remaining integral . So, it is easiest to just wait until the very end to include .     Derivation of the Integration by Parts Formula  You may recall that integration by substitution comes from the chain rule for derivatives. In a similar way, integration by parts comes from the product rule for derivatives. Recall the product rule for derivatives, which says that, for two functions, and ,   Taking the antiderivative of both sides gives,   The left-hand side is the integral of the derivative of , so it is just , so we can write,   Then, rearranging this formula to isolate gives,   This is the integration by parts formula, except the convention is to use and instead of and , and to write instead of , and instead of . So, we write it as,   as before.    Guidelines for Choosing and (LIATE)  An important part of using integration by parts is to choose the correct and . Intuitively,   Choose so its derivative is more simple than itself  Choose to be something that is easily integrated, and either becomes simpler or at least not more complicated.   There is a mnemonic for choosing called the LIATE rule (typically pronounced lie-ate ), which is an acronym that stands for:   L : logarithmic functions, e.g. .  I : inverse trigonometric functions, e.g. .  A : algebraic functions, of the form , like polynomial functions ( , etc.) and radical functions ( , etc.).  T : trigonometric functions, e.g. .  E : exponential functions, e.g. , .   The rule is:   Choose to be what is highest on the list  And then will be what is leftover.   Also, don't forget that you can also just choose to be the entire function and , if nothing else seems to work.    Examples   One-Step IBP ( )  Evaluate each integral.                     Definite Integrals, One Step ( )  Evaluate each definite integral.            One-Step Variants ( )  Evaluate each integral.                Cyclic Examples with Exponential and Trigonometric Functions ( )  Evaluate each integral.               Two-Step IBP ( )  Evaluate each integral.             Definite Integrals, One Step ( )  Evaluate each definite integral.          Definite Integrals, Two Steps ( )  Evaluate each definite integral.        Special Techniques ( )  Evaluate each integral.  we can integrate  we can integrate   we can integrate  we can integrate  similar to  similar to  similar to     Inverse Trigonometric Functions ( )  Evaluate each integral.     we can differentiate , as      Three or More Steps ( )  Evaluate each integral.             Definite Integrals ( )  Evaluate each definite integral.   Use first.       More Definite Integrals ( )  Evaluate each definite integral.   (you might notice a shortcut: it is an odd function on a symmetric interval, so the integral is equal to 0)     ( is a constant.)      Advanced Examples  Sometimes, a -substitution or trigonometric identity can be used to simplify the integral, which leads to an integral where you can use integration by parts.   Substitution then IBP ( )  Evaluate each integral.    let , leads to  let , leads to  let , leads to  let , leads to  let , leads to ; cyclic IBP  let , leads to  let , leads to  let , leads to  let , leads to  let , leads to ; cyclic IBP  let , leads to ; cyclic IBP  let , leads to    Evaluating  Evaluate , where is a constant, .     Particle Velocity  A particle has velocity m\/s. Find the distance traveled from time 0 to time .  m    Definite Integrals  Evaluate each definite integral.            Special Tricks  Evaluate each integral.  split the integral as , then use integration by parts on the 2nd integral  let and  let and or    "
},
{
  "id": "sec-integration-by-parts-2-2",
  "level": "2",
  "url": "sec-integration-by-parts.html#sec-integration-by-parts-2-2",
  "type": "Example",
  "number": "6.4.1",
  "title": "When to Use Integration by Parts.",
  "body": " When to Use Integration by Parts  For example, integration by parts is useful for:     times exponential  times logarithm  times sine  exponential times sine   "
},
{
  "id": "sec-integration-by-parts-2-12",
  "level": "2",
  "url": "sec-integration-by-parts.html#sec-integration-by-parts-2-12",
  "type": "Example",
  "number": "6.4.2",
  "title": "Evaluating <span class=\"process-math\">\\(\\int x e^x \\,dx\\)<\/span>.",
  "body": " Evaluating   Consider the integral,     The idea is to break up the integral into two parts, and , such that,   can be integrated easily, and doesn't become more complicated  can be differentiated easily, and its derivative is simpler than itself   In this case, it turns out we should choose and . Then, we can compute and ,         Then, the integral can be rewritten as ,   Therefore,    "
},
{
  "id": "sec-integration-by-parts-2-15",
  "level": "2",
  "url": "sec-integration-by-parts.html#sec-integration-by-parts-2-15",
  "type": "Example",
  "number": "6.4.3",
  "title": "Evaluating <span class=\"process-math\">\\(\\int x \\ln{x} \\,dx\\)<\/span>.",
  "body": " Evaluating   Consider the integral,     We can choose and , because the derivative of is which is simpler than itself ( has no weird function , it just involves ), and because can be easily integrated to . Then,         Then,    "
},
{
  "id": "sec-integration-by-parts-2-17",
  "level": "2",
  "url": "sec-integration-by-parts.html#sec-integration-by-parts-2-17",
  "type": "Example",
  "number": "6.4.4",
  "title": "Evaluating <span class=\"process-math\">\\(\\int x^2 \\sin{x} \\,dx\\)<\/span>.",
  "body": " Evaluating   Consider the integral,     We can choose and , because the derivative of is which is simpler than itself, and because can be easily integrated to . Then,         Then,   The new integral is less complicated because the power of decreased by one (from 2 to 1). Then, we can use IBP again for ,         Then,    "
},
{
  "id": "sec-integration-by-parts-2-18",
  "level": "2",
  "url": "sec-integration-by-parts.html#sec-integration-by-parts-2-18",
  "type": "Example",
  "number": "6.4.5",
  "title": "Evaluating <span class=\"process-math\">\\(\\int x^2 e^x \\,dx\\)<\/span>.",
  "body": " Evaluating   Consider the integral,     Choose and , because the derivative of is which is simpler than itself, and because can be easily integrated to itself. Then,         Then,   The new integral is simpler because the power of decreased by one. Using IBP again,           "
},
{
  "id": "sec-integration-by-parts-3",
  "level": "2",
  "url": "sec-integration-by-parts.html#sec-integration-by-parts-3",
  "type": "Checkpoint",
  "number": "6.4.6",
  "title": "Evaluating <span class=\"process-math\">\\(\\int x^3 e^x \\,dx\\)<\/span>.",
  "body": " Evaluating  Evaluate the integral .   "
},
{
  "id": "subsec-ibp-ln-3",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-ln-3",
  "type": "Example",
  "number": "6.4.7",
  "title": "Evaluating <span class=\"process-math\">\\(\\int \\ln{x} \\,dx\\)<\/span>.",
  "body": " Evaluating   Consider the integral,     At first, does not look like a product of functions, however, we can think of it as , and choose and . The derivative of is which is simpler than itself, and 1 can be easily integrated to . Then,         Then,    "
},
{
  "id": "subsec-ibp-cyclic-2",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-cyclic-2",
  "type": "Example",
  "number": "6.4.8",
  "title": "Evaluating <span class=\"process-math\">\\(\\int e^x \\sin x \\,dx\\)<\/span>.",
  "body": " Evaluating   Consider the integral,     Here, it turns out that we could choose either or to be or , and both would work. This is because the derivative and integral of is , and the derivative and integral of is or , so both of them are basically the same in terms of complexity. In this case, we will choose and . Then,         Then,   The second integral is similar to the first except that it has instead of . To evaluate it, we use IBP again,          The resulting integral is actually the same as the original integral we started with. This means that, like an equation, we can add the integral to both sides, and collect them together as like terms on the left-hand side,   Then, to solve for the desired integral, divide both sides by 2, and also finally add the constant of integration,    "
},
{
  "id": "subsec-ibp-cyclic-3",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-cyclic-3",
  "type": "Checkpoint",
  "number": "6.4.9",
  "title": "Evaluating <span class=\"process-math\">\\(\\int e^x \\cos x \\,dx\\)<\/span>.",
  "body": " Evaluating  Evaluate the integral .   "
},
{
  "id": "subsec-ibp-definite-4",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-definite-4",
  "type": "Example",
  "number": "6.4.10",
  "title": "Evaluating <span class=\"process-math\">\\(\\int_0^2 3x e^x \\,dx\\)<\/span>.",
  "body": " Evaluating   Evaluate the integral,            Then,    "
},
{
  "id": "subsec-ibp-summary-5",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-summary-5",
  "type": "Remark",
  "number": "6.4.11",
  "title": "",
  "body": " Note that integration by parts is a place-holder formula , in that the variables and are just place-holders for the functions we choose, and they are not new variables that we are substituting into the integral.  In contrast, recall that with substitution, the integral is transformed from to an integral in another variable .  With integration by parts, we do not substitute or , but instead just use the formula as a pattern to replace the given integral with an equivalent integral, still in terms of . In this way, you don't have to worry about changing the limits of integration for definite integrals.  "
},
{
  "id": "subsec-ibp-summary-6",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-summary-6",
  "type": "Remark",
  "number": "6.4.12",
  "title": "",
  "body": " With integration by parts, you don't have to worry about the constant of integration until the final answer. That is, when integrating to get , we do not need to include a constant of integration , because there will be a constant introduced by the remaining integral . So, it is easiest to just wait until the very end to include .  "
},
{
  "id": "subsec-ibp-examples-2",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-2",
  "type": "Exercise Group",
  "number": "6.4.13",
  "title": "One-Step IBP (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " One-Step IBP ( )  Evaluate each integral.                   "
},
{
  "id": "subsec-ibp-examples-3",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-3",
  "type": "Exercise Group",
  "number": "6.4.14",
  "title": "Definite Integrals, One Step (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Definite Integrals, One Step ( )  Evaluate each definite integral.          "
},
{
  "id": "subsec-ibp-examples-4",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-4",
  "type": "Exercise Group",
  "number": "6.4.15",
  "title": "One-Step Variants (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " One-Step Variants ( )  Evaluate each integral.              "
},
{
  "id": "subsec-ibp-examples-5",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-5",
  "type": "Exercise Group",
  "number": "6.4.16",
  "title": "Cyclic Examples with Exponential and Trigonometric Functions (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Cyclic Examples with Exponential and Trigonometric Functions ( )  Evaluate each integral.             "
},
{
  "id": "subsec-ibp-examples-6",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-6",
  "type": "Exercise Group",
  "number": "6.4.17",
  "title": "Two-Step IBP (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Two-Step IBP ( )  Evaluate each integral.           "
},
{
  "id": "subsec-ibp-examples-7",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-7",
  "type": "Exercise Group",
  "number": "6.4.18",
  "title": "Definite Integrals, One Step (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Definite Integrals, One Step ( )  Evaluate each definite integral.        "
},
{
  "id": "subsec-ibp-examples-8",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-8",
  "type": "Exercise Group",
  "number": "6.4.19",
  "title": "Definite Integrals, Two Steps (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Definite Integrals, Two Steps ( )  Evaluate each definite integral.      "
},
{
  "id": "subsec-ibp-examples-9",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-9",
  "type": "Exercise Group",
  "number": "6.4.20",
  "title": "Special Techniques (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Special Techniques ( )  Evaluate each integral.  we can integrate  we can integrate   we can integrate  we can integrate  similar to  similar to  similar to   "
},
{
  "id": "subsec-ibp-examples-10",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-10",
  "type": "Exercise Group",
  "number": "6.4.21",
  "title": "Inverse Trigonometric Functions (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Inverse Trigonometric Functions ( )  Evaluate each integral.     we can differentiate , as    "
},
{
  "id": "subsec-ibp-examples-11",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-11",
  "type": "Exercise Group",
  "number": "6.4.22",
  "title": "Three or More Steps (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Three or More Steps ( )  Evaluate each integral.           "
},
{
  "id": "subsec-ibp-examples-12",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-12",
  "type": "Exercise Group",
  "number": "6.4.23",
  "title": "Definite Integrals (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Definite Integrals ( )  Evaluate each definite integral.   Use first.     "
},
{
  "id": "subsec-ibp-examples-13",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-examples-13",
  "type": "Exercise Group",
  "number": "6.4.24",
  "title": "More Definite Integrals (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " More Definite Integrals ( )  Evaluate each definite integral.   (you might notice a shortcut: it is an odd function on a symmetric interval, so the integral is equal to 0)     ( is a constant.)   "
},
{
  "id": "subsec-ibp-advanced-3",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-advanced-3",
  "type": "Exercise Group",
  "number": "6.4.25",
  "title": "Substitution then IBP (<span class=\"process-math\">\\(\\star\\star\\star\\star\\)<\/span>).",
  "body": " Substitution then IBP ( )  Evaluate each integral.    let , leads to  let , leads to  let , leads to  let , leads to  let , leads to ; cyclic IBP  let , leads to  let , leads to  let , leads to  let , leads to  let , leads to ; cyclic IBP  let , leads to ; cyclic IBP  let , leads to  "
},
{
  "id": "subsec-ibp-advanced-4",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-advanced-4",
  "type": "Checkpoint",
  "number": "6.4.26",
  "title": "Evaluating <span class=\"process-math\">\\(\\int x^3\\cos(nx)\\,dx\\)<\/span>.",
  "body": " Evaluating  Evaluate , where is a constant, .   "
},
{
  "id": "subsec-ibp-advanced-5",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-advanced-5",
  "type": "Checkpoint",
  "number": "6.4.27",
  "title": "Particle Velocity.",
  "body": " Particle Velocity  A particle has velocity m\/s. Find the distance traveled from time 0 to time .  m  "
},
{
  "id": "subsec-ibp-advanced-6",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-advanced-6",
  "type": "Exercise Group",
  "number": "6.4.28",
  "title": "Definite Integrals.",
  "body": " Definite Integrals  Evaluate each definite integral.          "
},
{
  "id": "subsec-ibp-advanced-7",
  "level": "2",
  "url": "sec-integration-by-parts.html#subsec-ibp-advanced-7",
  "type": "Exercise Group",
  "number": "6.4.29",
  "title": "Special Tricks.",
  "body": " Special Tricks  Evaluate each integral.  split the integral as , then use integration by parts on the 2nd integral  let and  let and or  "
},
{
  "id": "sec-trigonometric-integrals",
  "level": "1",
  "url": "sec-trigonometric-integrals.html",
  "type": "Section",
  "number": "6.5",
  "title": "Trigonometric Integrals",
  "body": " Trigonometric Integrals   In this section, we continue analyzing integrals involving trigonometric functions. In particular, we consider integrals involving higher powers and products of trigonometric functions.    Powers of Sine and Cosine  Recall that previously, we did the integrals and using the power-reducing identities ( Integrals of Sine and Cosine Squared ). We can also evaluate integrals of higher powers of sine and cosine. We'll start with the next higher power, and , and then move on to the 4th power, and then the general case.   3rd Power of Cosine  Evaluate .   It turns out that we would like to make a substitution, either , or . Notice that if we separate out one factor of to the right,   Then, we can use the Pythagorean identity to rewrite in terms of sine,   Then, the substitution gives , and is perfectly there on the right side to be replaced by . Then,   Therefore,      3rd Power of Sine  Evaluate .   We can use a technique similar to . Separate out one factor of , and then use the Pythagorean identity to rewrite in terms of cosine,   Then, , gives,   Therefore,      4th Power of Cosine  Evaluate .   Here, the previous technique will not work, because if we separate out one factor of , then we will be left with , which we can't convert to sine using .  Instead, it turns out the correct technique is similar to the one we used to evaluate , which is to use the power-reducing identity. First, we can write as , and then use the power-reducing identity for ,   Here, we have reduced the power of cosine from 4 to 2, but we still have , so we can apply the power-reducing identity again to ,   Then, putting it all together,   Therefore,      Interestingly, the integral results in a non-trigonometric term (the linear term ), which had not occurred in the previous cases. This tends to happen when integrating even powers.    4th Power of Sine  Evaluate .   Using the same method as , we can write as , and then use the power-reducing identity for ,   Then, putting it all together,   Therefore,     In general,   For odd powers, separate out one factor, and then convert the remaining to the opposite trigonometric function, using or , and then use substitution.  For even powers, use the power-reducing identities to reduce the power to the first power, and then integrate.    5th Power of Cosine   Separate out one factor of , and then use the Pythagorean identity to rewrite in terms of sine, and then use substitution .      Integral of Products of Powers of Sine and Cosine  More generally, we can consider integrals with a power of sine multiplied with a power of cosine, of the form,   where are whole numbers. Sometimes, these are called trigonometric integrals , even though they are not the only type of integrals involving trig functions.   Integral of  Evaluate .   We can use substitution, because the derivative of is which is also there. Then,       Integral of  Evaluate .   It turns out that again, we can use substitution, because if we separate out one factor of to prepare for substitution,   Then, we can use the Pythagorean identity to rewrite in terms of cosine,   Now, the substitution will work, because the derivative of is , and is perfectly there on the right side to be replaced by (just account for the negative sign). Then,   Then,     In general, if at least one of the exponents on sine or cosine is odd , then we can use this technique, where we separate out one factor of the odd power, and then convert the remaining to the other trig function, using the Pythagorean identity, and then use -substitution.   Integral of  Evaluate .   Here, both powers are odd, so we can separate out either power. If we separate out one factor of , then we can use the Pythagorean identity to rewrite in terms of sine,   Then,   Then,   Alternatively, if we separate out one factor of , then convert the rest to cosine using ,   Then,   Then,   In fact, both of the final answers are correct, and equivalent, even though they look different.   In fact, they only differ by a constant. Here is a graph of each: Graph of and . Notice that they are the same graph, just with a vertical shift.    In general,   If both exponents are odd, then you can separate off either sine or cosine.  With each choice, you will get answers which look different, but they will be equivalent.   If both powers are even, then the integral is more complicated, because we can't use the previous technique. Instead, we can use the power-reducing identities to reduce the powers, and then integrate.   Integral of  Evaluate .   Here, both exponents are even, so we use the power-reducing identities,   There is still , which is to the 2nd power, so apply the power-reducing identity again,      Integral of  Evaluate .   Both exponents are even again. This requires more tedious algebra than the previous example, because the exponents are bigger. But once again, we start with the power-reducing identities,   We want to simplify as much as possible before integrating,   The integral of 1 and are straightforward, but the integral of and are more complicated,   Then, for , the power is even, so use the power-reducing identity again,   For , the power is odd, so use substitution, by separating out one factor of , and using the Pythagorean identity to rewrite in terms of sine,   Finally, putting it all together,     In summary,   Trigonometric Integrals   To evaluate an integral of the form , where are non-negative integers:    If or are odd (or both), then separate out one factor of the odd power, and convert the remaining to the other trigonometric function, using,    Odd power of sine factor out and use .  Odd power of cosine factor out and use .     If and are both even, then reduce the powers of the trigonometric functions to the first power, using the power-reducing identities,        Evaluate Each Integral  Evaluate each integral.  Factor out , use , and let .  Factor out , use , and let .  Factor out , use , expand , and let .  Both exponents are even, so use power-reducing identities.  Factor out , use , and let .  Factor out , use , and let .     Powers of Tangents and Secants  We can also consider integrals of powers of tangent and secant. The techniques are similar to those for sine and cosine, but there are some differences, because the identities and derivatives are different. First, recall the derivatives of tangent and secant,   And the Pythagorean identities for tangent and secant,     Integral of Products of Powers of Tangents and Secants  Integrals of a product of powers of tangent and secant can be evaluated using similar methods as for products of sine and cosine. In other words, of the form,   Intuitively, this is because tangent and secant are related by the Pythagorean identity,   This allows us to convert between even powers of tangent and secant (just like we converted between sine and cosine).  Also, the derivatives of tangent and secant are related to each other,   This means that often we can use substitution, with being either tangent or secant, depending on the situation (just like we used substitution with sine and cosine).   Tangent Squared  We already did and , so let's consider .   This integral requires a bit of a trick. We can use the identity ,   Then, recall that , so,   Thus,      Integral of  Evaluate .   The derivative of is , so will work well. Then, . Then,      Integral of  Evaluate .   Again, the derivative of is , so will work well. Then, . Then,     In general, if we have an expression involving tangent, and also , then we can use substitution with .   Tangent Cubed  Evaluate .   This also requires a bit of a trick. Separate out , to leave , and use the Pythagorean identity to rewrite in terms of secant,   For the 1st integral, we can use substitution with , so that . For the 2nd integral, this is the Integral of Tangent , which is . Then,   Putting it all together,      Tangent 4th Power  Evaluate .   This is similar to , because we can convert to , and then use the Pythagorean identity to rewrite one of the in terms of secant,   Then, splitting the integral,   For the 2nd integral, we have seen it before, as this is the Integral of Tangent Squared,   For the first integral, we can use substitution, with , so that . Then,   Therefore,      Integral of  Evaluate .   First, like before, separate off , because it is the derivative of , to prepare for the substitution ,   Then, convert the remaining to tangent, using the identity ,   Then,   Then,     This technique of separating off works as long as the exponent of secant is even. Otherwise, if the exponent is odd, we'll need a different technique.   Integral of  Evaluate .   Here, the exponent of secant is 3 which is odd, so we can't use the previous technique. This is because if we separate off , then,   We'll have only 1 factor of secant left, which we can't convert to tangent using the Pythagorean identity.  However, it turns out we can use the derivative of instead, which is . Separate off to prepare for the substitution ,   Then,   Then,      Integral of  Evaluate .   The exponent of secant is 3 which is odd, so like the previous example, we can separate off ,   Then, convert the remaining to secant, using the identity ,   Then,   Then,     In general, this technique of separating out will work when the exponent of secant is odd, and the exponent of tangent is also odd.   Integral of   Split off , and convert the rest to secant using .    Lastly, the final situation is if the power of secant is odd, and the power of tangent is even. In this case, the integral is more complicated, and there isn't a simple one-step substitution. You may not ever encounter an integral like this.  In summary,   Integrals of Products of Tangents and Secants   For an integral of the form :   If is even (and is anything), then split off , convert the remaining even power to tangent using , and let .  If is odd and is odd, then split off , convert the remaining even power to secant using , and let .  If is odd and is even, then the integral is more complicated, and there isn't a simple one-step substitution.      Evaluate Each Integral  Evaluate each integral.  Split off , and let .  Split off , and let .  Split off , and expand .  Split off , and let .  Split off , and convert the rest to secant using .  Split off , and let .  Let , so .     Examples   ★ Evaluate Each Integral  Evaluate each integral.   Separate off , let .   Separate off , let .  Separate off , let .  Separate off , let .   Separate off , let .  Separate off , let .        ★ Definite Integrals  Evaluate each definite integral.       Separate off , let .  Separate off , let .    ★★ Evaluate Each Integral  Evaluate each integral.               Rewrite as , then use .    ★★ Powers and Products of Sine and Cosine (Definite Integrals)  Evaluate each integral.            ★★ Powers and Products of Tangent and Secant  Evaluate each integral.                       ★★ Powers and Products of Cotangent and Cosecant  Evaluate each integral.  Use to convert the even power of cotangent to cosecant, and then use .            ★★ Tangent, Secant, Cotangent, and Cosecant (Definite Integrals)  Evaluate each integral.  Separate off , let .   Separate off , let .  Separate off , let .  Rewrite (tricky!), then use , so .   Split the integral as , or factor to get , then use .  Write , then split into .  Write , then use .  The integrand is even, so can use , and write .  Use , so , and rewrite as .    ★★★ Mixed and Challenging Integrals  Evaluate each integral.  , leads to .  Use , leads to .  Use , leads to .  Rewrite in terms of sine and cosine, leads to .  Rewrite in terms of sine and cosine, leads to , then use .  Rewrite as , then use .  Use , then let , leads to .    using two methods:   Using .  Using .    (a) . (b) , so write the integrand as .  (a) . (b) .   Use , so .  Rewrite in terms of sine and cosine, leads to , then use .  Rewrite as , then let .  Rewrite in terms of sine and cosine, leads to .  Split the fraction, leads to , then use the power-reducing formula for , and use for the 2nd integral.  Use , then write .    ★★★★ Advanced (Multiple Techniques Required)  Evaluate each integral.  Use the formula , then evaluate from to .  Use , so , then apply the formula for .  Use , then integrate , using integration by parts on the second integral.  First rewrite and integrate using , then use integration by parts with and .     More Complicated Tangent and Secant Integrals  For an integral of tangent and secant, the integral is more complicated if the exponent of secant is odd, and the exponent of tangent is even. In this case, there isn't a straightforward technique, and we have to be creative.   Secant 3rd Power  Evaluate .   This is more tricky. It turns out that one way is to use integration by parts, by splitting the integral as,   Then,        Then,   The original integral appears on the right-hand side. Then, combining them together,   For , recall that . Putting it all together,   A very interesting pattern is that on the right-hand side, there is which is the derivative of , and which is the integral of . In other words, the integral of secant cubed is the average of the derivative and integral of secant.     Integral of  Evaluate .   Here, the exponent of secant is 1 which is odd, and the exponent of tangent is 2 which is even, so this is the case where there isn't a straightforward technique. It turns out, the trick is to use the identity ,   These are 2 integrals which we have seen before,   For , we can use integration by parts, by splitting the integral as .  For , this is a standard integral, and recall that .       Evaluate Each Integral  Evaluate each integral.  Use , and split the integral as . Use integration by parts on , which will result in the same integral appearing . Solve for the integral.  Use , expand, and integrate using the reduction formulas for odd powers of secant.    "
},
{
  "id": "subsec-powers-sin-cos-3",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-powers-sin-cos-3",
  "type": "Example",
  "number": "6.5.1",
  "title": "3rd Power of Cosine.",
  "body": " 3rd Power of Cosine  Evaluate .   It turns out that we would like to make a substitution, either , or . Notice that if we separate out one factor of to the right,   Then, we can use the Pythagorean identity to rewrite in terms of sine,   Then, the substitution gives , and is perfectly there on the right side to be replaced by . Then,   Therefore,    "
},
{
  "id": "subsec-powers-sin-cos-4",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-powers-sin-cos-4",
  "type": "Example",
  "number": "6.5.2",
  "title": "3rd Power of Sine.",
  "body": " 3rd Power of Sine  Evaluate .   We can use a technique similar to . Separate out one factor of , and then use the Pythagorean identity to rewrite in terms of cosine,   Then, , gives,   Therefore,    "
},
{
  "id": "subsec-powers-sin-cos-5",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-powers-sin-cos-5",
  "type": "Example",
  "number": "6.5.3",
  "title": "4th Power of Cosine.",
  "body": " 4th Power of Cosine  Evaluate .   Here, the previous technique will not work, because if we separate out one factor of , then we will be left with , which we can't convert to sine using .  Instead, it turns out the correct technique is similar to the one we used to evaluate , which is to use the power-reducing identity. First, we can write as , and then use the power-reducing identity for ,   Here, we have reduced the power of cosine from 4 to 2, but we still have , so we can apply the power-reducing identity again to ,   Then, putting it all together,   Therefore,    "
},
{
  "id": "subsec-powers-sin-cos-6",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-powers-sin-cos-6",
  "type": "Remark",
  "number": "6.5.4",
  "title": "",
  "body": " Interestingly, the integral results in a non-trigonometric term (the linear term ), which had not occurred in the previous cases. This tends to happen when integrating even powers.  "
},
{
  "id": "subsec-powers-sin-cos-7",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-powers-sin-cos-7",
  "type": "Example",
  "number": "6.5.5",
  "title": "4th Power of Sine.",
  "body": " 4th Power of Sine  Evaluate .   Using the same method as , we can write as , and then use the power-reducing identity for ,   Then, putting it all together,   Therefore,    "
},
{
  "id": "subsec-powers-sin-cos-10",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-powers-sin-cos-10",
  "type": "Checkpoint",
  "number": "6.5.6",
  "title": "5th Power of Cosine.",
  "body": " 5th Power of Cosine   Separate out one factor of , and then use the Pythagorean identity to rewrite in terms of sine, and then use substitution .   "
},
{
  "id": "subsec-products-sin-cos-4",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-sin-cos-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "trigonometric integrals "
},
{
  "id": "subsec-products-sin-cos-5",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-sin-cos-5",
  "type": "Example",
  "number": "6.5.7",
  "title": "Integral of <span class=\"process-math\">\\(\\sin^4{x} \\cos{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   We can use substitution, because the derivative of is which is also there. Then,     "
},
{
  "id": "subsec-products-sin-cos-6",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-sin-cos-6",
  "type": "Example",
  "number": "6.5.8",
  "title": "Integral of <span class=\"process-math\">\\(\\sin^3{x} \\cos^2{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   It turns out that again, we can use substitution, because if we separate out one factor of to prepare for substitution,   Then, we can use the Pythagorean identity to rewrite in terms of cosine,   Now, the substitution will work, because the derivative of is , and is perfectly there on the right side to be replaced by (just account for the negative sign). Then,   Then,    "
},
{
  "id": "subsec-products-sin-cos-8",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-sin-cos-8",
  "type": "Example",
  "number": "6.5.9",
  "title": "Integral of <span class=\"process-math\">\\(\\sin^3{x} \\cos^3{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   Here, both powers are odd, so we can separate out either power. If we separate out one factor of , then we can use the Pythagorean identity to rewrite in terms of sine,   Then,   Then,   Alternatively, if we separate out one factor of , then convert the rest to cosine using ,   Then,   Then,   In fact, both of the final answers are correct, and equivalent, even though they look different.   In fact, they only differ by a constant. Here is a graph of each: Graph of and . Notice that they are the same graph, just with a vertical shift.   "
},
{
  "id": "subsec-products-sin-cos-12",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-sin-cos-12",
  "type": "Example",
  "number": "6.5.10",
  "title": "Integral of <span class=\"process-math\">\\(\\sin^2{x} \\cos^2{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   Here, both exponents are even, so we use the power-reducing identities,   There is still , which is to the 2nd power, so apply the power-reducing identity again,    "
},
{
  "id": "subsec-products-sin-cos-13",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-sin-cos-13",
  "type": "Example",
  "number": "6.5.11",
  "title": "Integral of <span class=\"process-math\">\\(\\sin^2{x} \\cos^4{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   Both exponents are even again. This requires more tedious algebra than the previous example, because the exponents are bigger. But once again, we start with the power-reducing identities,   We want to simplify as much as possible before integrating,   The integral of 1 and are straightforward, but the integral of and are more complicated,   Then, for , the power is even, so use the power-reducing identity again,   For , the power is odd, so use substitution, by separating out one factor of , and using the Pythagorean identity to rewrite in terms of sine,   Finally, putting it all together,    "
},
{
  "id": "thm-trig-integrals-sin-cos",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#thm-trig-integrals-sin-cos",
  "type": "Theorem",
  "number": "6.5.12",
  "title": "Trigonometric Integrals.",
  "body": " Trigonometric Integrals   To evaluate an integral of the form , where are non-negative integers:    If or are odd (or both), then separate out one factor of the odd power, and convert the remaining to the other trigonometric function, using,    Odd power of sine factor out and use .  Odd power of cosine factor out and use .     If and are both even, then reduce the powers of the trigonometric functions to the first power, using the power-reducing identities,      "
},
{
  "id": "subsec-products-sin-cos-16",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-sin-cos-16",
  "type": "Exercise Group",
  "number": "6.5.13",
  "title": "Evaluate Each Integral.",
  "body": " Evaluate Each Integral  Evaluate each integral.  Factor out , use , and let .  Factor out , use , and let .  Factor out , use , expand , and let .  Both exponents are even, so use power-reducing identities.  Factor out , use , and let .  Factor out , use , and let .  "
},
{
  "id": "subsec-products-tan-sec-10",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-10",
  "type": "Example",
  "number": "6.5.14",
  "title": "Tangent Squared.",
  "body": " Tangent Squared  We already did and , so let's consider .   This integral requires a bit of a trick. We can use the identity ,   Then, recall that , so,   Thus,    "
},
{
  "id": "subsec-products-tan-sec-11",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-11",
  "type": "Example",
  "number": "6.5.15",
  "title": "Integral of <span class=\"process-math\">\\(\\tan{x} \\sec^2{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   The derivative of is , so will work well. Then, . Then,    "
},
{
  "id": "subsec-products-tan-sec-12",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-12",
  "type": "Example",
  "number": "6.5.16",
  "title": "Integral of <span class=\"process-math\">\\(\\tan^3{x} \\sec^2{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   Again, the derivative of is , so will work well. Then, . Then,    "
},
{
  "id": "subsec-products-tan-sec-14",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-14",
  "type": "Example",
  "number": "6.5.17",
  "title": "Tangent Cubed.",
  "body": " Tangent Cubed  Evaluate .   This also requires a bit of a trick. Separate out , to leave , and use the Pythagorean identity to rewrite in terms of secant,   For the 1st integral, we can use substitution with , so that . For the 2nd integral, this is the Integral of Tangent , which is . Then,   Putting it all together,    "
},
{
  "id": "subsec-products-tan-sec-15",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-15",
  "type": "Example",
  "number": "6.5.18",
  "title": "Tangent 4th Power.",
  "body": " Tangent 4th Power  Evaluate .   This is similar to , because we can convert to , and then use the Pythagorean identity to rewrite one of the in terms of secant,   Then, splitting the integral,   For the 2nd integral, we have seen it before, as this is the Integral of Tangent Squared,   For the first integral, we can use substitution, with , so that . Then,   Therefore,    "
},
{
  "id": "subsec-products-tan-sec-16",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-16",
  "type": "Example",
  "number": "6.5.19",
  "title": "Integral of <span class=\"process-math\">\\(\\tan^3{x} \\sec^4{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   First, like before, separate off , because it is the derivative of , to prepare for the substitution ,   Then, convert the remaining to tangent, using the identity ,   Then,   Then,    "
},
{
  "id": "subsec-products-tan-sec-18",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-18",
  "type": "Example",
  "number": "6.5.20",
  "title": "Integral of <span class=\"process-math\">\\(\\tan{x} \\sec^3{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   Here, the exponent of secant is 3 which is odd, so we can't use the previous technique. This is because if we separate off , then,   We'll have only 1 factor of secant left, which we can't convert to tangent using the Pythagorean identity.  However, it turns out we can use the derivative of instead, which is . Separate off to prepare for the substitution ,   Then,   Then,    "
},
{
  "id": "subsec-products-tan-sec-19",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-19",
  "type": "Example",
  "number": "6.5.21",
  "title": "Integral of <span class=\"process-math\">\\(\\tan^3{x} \\sec^3{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   The exponent of secant is 3 which is odd, so like the previous example, we can separate off ,   Then, convert the remaining to secant, using the identity ,   Then,   Then,    "
},
{
  "id": "subsec-products-tan-sec-21",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-21",
  "type": "Checkpoint",
  "number": "6.5.22",
  "title": "Integral of <span class=\"process-math\">\\(\\tan^5{x} \\sec^5{x}\\)<\/span>.",
  "body": " Integral of   Split off , and convert the rest to secant using .   "
},
{
  "id": "thm-trig-integrals-tan-sec",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#thm-trig-integrals-tan-sec",
  "type": "Theorem",
  "number": "6.5.23",
  "title": "Integrals of Products of Tangents and Secants.",
  "body": " Integrals of Products of Tangents and Secants   For an integral of the form :   If is even (and is anything), then split off , convert the remaining even power to tangent using , and let .  If is odd and is odd, then split off , convert the remaining even power to secant using , and let .  If is odd and is even, then the integral is more complicated, and there isn't a simple one-step substitution.    "
},
{
  "id": "subsec-products-tan-sec-25",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-products-tan-sec-25",
  "type": "Exercise Group",
  "number": "6.5.24",
  "title": "Evaluate Each Integral.",
  "body": " Evaluate Each Integral  Evaluate each integral.  Split off , and let .  Split off , and let .  Split off , and expand .  Split off , and let .  Split off , and convert the rest to secant using .  Split off , and let .  Let , so .  "
},
{
  "id": "subsec-trig-integrals-examples-2-2",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-2",
  "type": "Exercise Group",
  "number": "6.5.25",
  "title": "★ Evaluate Each Integral.",
  "body": " ★ Evaluate Each Integral  Evaluate each integral.   Separate off , let .   Separate off , let .  Separate off , let .  Separate off , let .   Separate off , let .  Separate off , let .      "
},
{
  "id": "subsec-trig-integrals-examples-2-3",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-3",
  "type": "Exercise Group",
  "number": "6.5.26",
  "title": "★ Definite Integrals.",
  "body": " ★ Definite Integrals  Evaluate each definite integral.       Separate off , let .  Separate off , let .  "
},
{
  "id": "subsec-trig-integrals-examples-2-4",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-4",
  "type": "Exercise Group",
  "number": "6.5.27",
  "title": "★★ Evaluate Each Integral.",
  "body": " ★★ Evaluate Each Integral  Evaluate each integral.               Rewrite as , then use .  "
},
{
  "id": "subsec-trig-integrals-examples-2-5",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-5",
  "type": "Exercise Group",
  "number": "6.5.28",
  "title": "★★ Powers and Products of Sine and Cosine (Definite Integrals).",
  "body": " ★★ Powers and Products of Sine and Cosine (Definite Integrals)  Evaluate each integral.          "
},
{
  "id": "subsec-trig-integrals-examples-2-6",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-6",
  "type": "Exercise Group",
  "number": "6.5.29",
  "title": "★★ Powers and Products of Tangent and Secant.",
  "body": " ★★ Powers and Products of Tangent and Secant  Evaluate each integral.                     "
},
{
  "id": "subsec-trig-integrals-examples-2-7",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-7",
  "type": "Exercise Group",
  "number": "6.5.30",
  "title": "★★ Powers and Products of Cotangent and Cosecant.",
  "body": " ★★ Powers and Products of Cotangent and Cosecant  Evaluate each integral.  Use to convert the even power of cotangent to cosecant, and then use .          "
},
{
  "id": "subsec-trig-integrals-examples-2-8",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-8",
  "type": "Exercise Group",
  "number": "6.5.31",
  "title": "★★ Tangent, Secant, Cotangent, and Cosecant (Definite Integrals).",
  "body": " ★★ Tangent, Secant, Cotangent, and Cosecant (Definite Integrals)  Evaluate each integral.  Separate off , let .   Separate off , let .  Separate off , let .  Rewrite (tricky!), then use , so .   Split the integral as , or factor to get , then use .  Write , then split into .  Write , then use .  The integrand is even, so can use , and write .  Use , so , and rewrite as .  "
},
{
  "id": "subsec-trig-integrals-examples-2-9",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-9",
  "type": "Exercise Group",
  "number": "6.5.32",
  "title": "★★★ Mixed and Challenging Integrals.",
  "body": " ★★★ Mixed and Challenging Integrals  Evaluate each integral.  , leads to .  Use , leads to .  Use , leads to .  Rewrite in terms of sine and cosine, leads to .  Rewrite in terms of sine and cosine, leads to , then use .  Rewrite as , then use .  Use , then let , leads to .    using two methods:   Using .  Using .    (a) . (b) , so write the integrand as .  (a) . (b) .   Use , so .  Rewrite in terms of sine and cosine, leads to , then use .  Rewrite as , then let .  Rewrite in terms of sine and cosine, leads to .  Split the fraction, leads to , then use the power-reducing formula for , and use for the 2nd integral.  Use , then write .  "
},
{
  "id": "subsec-trig-integrals-examples-2-10",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-examples-2-10",
  "type": "Exercise Group",
  "number": "6.5.33",
  "title": "★★★★ Advanced (Multiple Techniques Required).",
  "body": " ★★★★ Advanced (Multiple Techniques Required)  Evaluate each integral.  Use the formula , then evaluate from to .  Use , so , then apply the formula for .  Use , then integrate , using integration by parts on the second integral.  First rewrite and integrate using , then use integration by parts with and .  "
},
{
  "id": "subsec-trig-integrals-advanced-3",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-advanced-3",
  "type": "Example",
  "number": "6.5.34",
  "title": "Secant 3rd Power.",
  "body": " Secant 3rd Power  Evaluate .   This is more tricky. It turns out that one way is to use integration by parts, by splitting the integral as,   Then,        Then,   The original integral appears on the right-hand side. Then, combining them together,   For , recall that . Putting it all together,   A very interesting pattern is that on the right-hand side, there is which is the derivative of , and which is the integral of . In other words, the integral of secant cubed is the average of the derivative and integral of secant.   "
},
{
  "id": "subsec-trig-integrals-advanced-4",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-advanced-4",
  "type": "Example",
  "number": "6.5.35",
  "title": "Integral of <span class=\"process-math\">\\(\\tan^2{x} \\sec{x}\\)<\/span>.",
  "body": " Integral of  Evaluate .   Here, the exponent of secant is 1 which is odd, and the exponent of tangent is 2 which is even, so this is the case where there isn't a straightforward technique. It turns out, the trick is to use the identity ,   These are 2 integrals which we have seen before,   For , we can use integration by parts, by splitting the integral as .  For , this is a standard integral, and recall that .     "
},
{
  "id": "subsec-trig-integrals-advanced-5",
  "level": "2",
  "url": "sec-trigonometric-integrals.html#subsec-trig-integrals-advanced-5",
  "type": "Exercise Group",
  "number": "6.5.36",
  "title": "Evaluate Each Integral.",
  "body": " Evaluate Each Integral  Evaluate each integral.  Use , and split the integral as . Use integration by parts on , which will result in the same integral appearing . Solve for the integral.  Use , expand, and integrate using the reduction formulas for odd powers of secant.  "
},
{
  "id": "sec-inverse-trig-sub",
  "level": "1",
  "url": "sec-inverse-trig-sub.html",
  "type": "Section",
  "number": "6.6",
  "title": "Inverse Trigonometric Substitution",
  "body": " Inverse Trigonometric Substitution   Inverse trigonometric substitution is a technique used to evaluate integrals that contain expressions of the form , , or . This method uses trigonometric identities to simplify these integrals.    Summary of Inverse Trigonometric Substitution                                    Identify the form of the substitution (sine, tangent, or secant).  Apply the substitution. Sketch a right triangle and label the sides, to represent the relationships between and .  Simplify the integral.  Integrate with the new variable , using previous strategies, typically a trigonometric integral.  Back-substitute using the inverse trigonometric function to substitute back for .      Examples   Example   Evaluate .    Let , so .               Example   Determine      Example   Determine      Example   Determine       Evaluate       Evaluate       Evaluate       Evaluate       Evaluate       Evaluate       Evaluate      "
},
{
  "id": "summary-of-inverse-trigonometric-substitution-2",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#summary-of-inverse-trigonometric-substitution-2",
  "type": "Table",
  "number": "6.6.1",
  "title": "",
  "body": "                            "
},
{
  "id": "examples-2",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-2",
  "type": "Checkpoint",
  "number": "6.6.2",
  "title": "Example.",
  "body": " Example   Evaluate .    Let , so .             "
},
{
  "id": "examples-3",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-3",
  "type": "Checkpoint",
  "number": "6.6.3",
  "title": "Example.",
  "body": " Example   Determine    "
},
{
  "id": "examples-4",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-4",
  "type": "Checkpoint",
  "number": "6.6.4",
  "title": "Example.",
  "body": " Example   Determine    "
},
{
  "id": "examples-5",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-5",
  "type": "Checkpoint",
  "number": "6.6.5",
  "title": "Example.",
  "body": " Example   Determine    "
},
{
  "id": "examples-6",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-6",
  "type": "Checkpoint",
  "number": "6.6.6",
  "title": "",
  "body": "  Evaluate    "
},
{
  "id": "examples-7",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-7",
  "type": "Checkpoint",
  "number": "6.6.7",
  "title": "",
  "body": "  Evaluate    "
},
{
  "id": "examples-8",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-8",
  "type": "Checkpoint",
  "number": "6.6.8",
  "title": "",
  "body": "  Evaluate    "
},
{
  "id": "examples-9",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-9",
  "type": "Checkpoint",
  "number": "6.6.9",
  "title": "",
  "body": "  Evaluate    "
},
{
  "id": "examples-10",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-10",
  "type": "Checkpoint",
  "number": "6.6.10",
  "title": "",
  "body": "  Evaluate    "
},
{
  "id": "examples-11",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-11",
  "type": "Checkpoint",
  "number": "6.6.11",
  "title": "",
  "body": "  Evaluate    "
},
{
  "id": "examples-12",
  "level": "2",
  "url": "sec-inverse-trig-sub.html#examples-12",
  "type": "Checkpoint",
  "number": "6.6.12",
  "title": "",
  "body": "  Evaluate    "
},
{
  "id": "sec-nth-term-test",
  "level": "1",
  "url": "sec-nth-term-test.html",
  "type": "Section",
  "number": "7.1",
  "title": "nth Term Test for Divergence",
  "body": " nth Term Test for Divergence   Geometric series and telescoping series are the 2 main examples of series that we can find their sums exactly. However, for most series, we cannot find their sums exactly, and we need to use tests to determine whether they converge or diverge.  This first test we will learn basically says that if the terms of a series do not eventually become small, then the series cannot converge.   Limit of the nth term of a convergent series  If the series converges, then .    nth Term Test for Divergence  If (or does not exist), then the series diverges.   Intuitively, for a series to converge, recall that its partial sums must approach a single number. This can only happen if the numbers you're adding eventually become smaller and smaller, so they change the sum by less and less. If the terms do not become small, then the partial sums can't approach a limit, and the series diverges.           Divergence of n\/(2n+1)  Consider the series,   The terms do not approach zero, because,   Therefore, by the th term test, the series diverges. Intuitively, consider its partial sums: Partial Sums of . Notice that the partial sums grow and grow, and don't approach a single number. Intuitively, since the terms approach , the series is like adding a number close to over and over again. Therefore, the series is going to diverge.    Oscillating Series  Consider the series,   This series diverges, because its partial sums will be,   After we add 1, the sum becomes 1, and after we add -1, the sum becomes 0, and so on. In particular, we could say that the partial sums are given by,   The limit of the partial sums as does not exist, and therefore the sum diverges. Alternatively, we can use the th term test. The limit does not exist, and so by the th term test, the series diverges.    Divergence of n^2\/(n^2-1)  Consider the series,   As , , and so by the th term test, the series diverges.    Divergence of cos(2\/n)  Consider the series   We have   Therefore, by the th term test, the series diverges.   In summary,   In fact, the reverse direction (the converse) of this statement is not true, in that if the terms of a sequence become small ( ), it is not necessarily true that the series always converges. In other words, if the terms eventually become small, the th term test is inconclusive.   The nth term test is also sometimes called the divergence test , because it can only be used to show a series diverges.     Harmonic Series   Harmonic Series   The harmonic series , is the sum of the reciprocals of the natural numbers,      This series is called the harmonic series, because it is related to the harmonics of a vibrating string. The th harmonic of a vibrating string is the frequency that is times the fundamental frequency, and the amplitude of the th harmonic is proportional to .   In fact, the harmonic series diverges, even though its terms become small. Intuitively, consider its partial sums: Partial Sums of the Harmonic Series up to terms . Notice that the partial sums grow and grow, even if they grow slowly. You might recognize the pattern of partial sums looks like a logarithmic function (like ), and indeed, the th partial sum of the harmonic series is approximately , which goes to infinity as . Therefore, the harmonic series diverges.  In summary,    Inconclusive Test for n\/(n^2+1)  Consider the series,   As , , and so by the th term test, the test is inconclusive. In fact, this series diverges (we will see how to show this later on).    Divergence of ln(1\/n)  Consider the series,   As , , and so , which is not 0. Therefore, by the th term test, the series diverges.     Examples   nth Term Test (★)  Use the th term test to determine if each series diverges, or if the test is inconclusive.  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Inconclusive, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because    nth Term Test (★★)  Use the th term test to determine if each series diverges, or if the test is inconclusive.  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Inconclusive, because  Diverges, because  Diverges, because    nth Term Test (★★★)  Use the th term test to determine if each series diverges, or if the test is inconclusive.  Diverges, because  Diverges, because  Inconclusive, because  Rewrite as and use . Diverges, because  Rewrite as and use . Diverges, because  Recall that . Diverges, because     Advanced Examples   Advanced Examples (★★★★)  Use the th term test to determine if each series diverges, or if the test is inconclusive.  Rewrite as and use , or rewrite as and use . Diverges, because  Diverges  Rewrite as and use . Diverges, because  The numerator has factors of , while the denominator has factors decreasing from to 1, so the top grows faster. Or, rewrite as and notice every factor is at least 1, so the terms do not approach 0. Diverges, because    "
},
{
  "id": "sec-nth-term-test-2-3",
  "level": "2",
  "url": "sec-nth-term-test.html#sec-nth-term-test-2-3",
  "type": "Theorem",
  "number": "7.1.1",
  "title": "Limit of the nth term of a convergent series.",
  "body": " Limit of the nth term of a convergent series  If the series converges, then .  "
},
{
  "id": "sec-nth-term-test-2-4",
  "level": "2",
  "url": "sec-nth-term-test.html#sec-nth-term-test-2-4",
  "type": "Theorem",
  "number": "7.1.2",
  "title": "nth Term Test for Divergence.",
  "body": " nth Term Test for Divergence  If (or does not exist), then the series diverges.  "
},
{
  "id": "sec-nth-term-test-2-7",
  "level": "2",
  "url": "sec-nth-term-test.html#sec-nth-term-test-2-7",
  "type": "Example",
  "number": "7.1.3",
  "title": "Divergence of n\/(2n+1).",
  "body": " Divergence of n\/(2n+1)  Consider the series,   The terms do not approach zero, because,   Therefore, by the th term test, the series diverges. Intuitively, consider its partial sums: Partial Sums of . Notice that the partial sums grow and grow, and don't approach a single number. Intuitively, since the terms approach , the series is like adding a number close to over and over again. Therefore, the series is going to diverge.  "
},
{
  "id": "sec-nth-term-test-2-8",
  "level": "2",
  "url": "sec-nth-term-test.html#sec-nth-term-test-2-8",
  "type": "Example",
  "number": "7.1.4",
  "title": "Oscillating Series.",
  "body": " Oscillating Series  Consider the series,   This series diverges, because its partial sums will be,   After we add 1, the sum becomes 1, and after we add -1, the sum becomes 0, and so on. In particular, we could say that the partial sums are given by,   The limit of the partial sums as does not exist, and therefore the sum diverges. Alternatively, we can use the th term test. The limit does not exist, and so by the th term test, the series diverges.  "
},
{
  "id": "sec-nth-term-test-2-9",
  "level": "2",
  "url": "sec-nth-term-test.html#sec-nth-term-test-2-9",
  "type": "Example",
  "number": "7.1.5",
  "title": "Divergence of n^2\/(n^2-1).",
  "body": " Divergence of n^2\/(n^2-1)  Consider the series,   As , , and so by the th term test, the series diverges.  "
},
{
  "id": "sec-nth-term-test-2-10",
  "level": "2",
  "url": "sec-nth-term-test.html#sec-nth-term-test-2-10",
  "type": "Example",
  "number": "7.1.6",
  "title": "Divergence of cos(2\/n).",
  "body": " Divergence of cos(2\/n)  Consider the series   We have   Therefore, by the th term test, the series diverges.  "
},
{
  "id": "sec-nth-term-test-2-14",
  "level": "2",
  "url": "sec-nth-term-test.html#sec-nth-term-test-2-14",
  "type": "Remark",
  "number": "7.1.7",
  "title": "",
  "body": " The nth term test is also sometimes called the divergence test , because it can only be used to show a series diverges.  "
},
{
  "id": "subsec-harmonic-series-2",
  "level": "2",
  "url": "sec-nth-term-test.html#subsec-harmonic-series-2",
  "type": "Definition",
  "number": "7.1.8",
  "title": "Harmonic Series.",
  "body": " Harmonic Series   The harmonic series , is the sum of the reciprocals of the natural numbers,    "
},
{
  "id": "subsec-harmonic-series-3",
  "level": "2",
  "url": "sec-nth-term-test.html#subsec-harmonic-series-3",
  "type": "Remark",
  "number": "7.1.9",
  "title": "",
  "body": " This series is called the harmonic series, because it is related to the harmonics of a vibrating string. The th harmonic of a vibrating string is the frequency that is times the fundamental frequency, and the amplitude of the th harmonic is proportional to .  "
},
{
  "id": "subsec-harmonic-series-7",
  "level": "2",
  "url": "sec-nth-term-test.html#subsec-harmonic-series-7",
  "type": "Example",
  "number": "7.1.10",
  "title": "Inconclusive Test for n\/(n^2+1).",
  "body": " Inconclusive Test for n\/(n^2+1)  Consider the series,   As , , and so by the th term test, the test is inconclusive. In fact, this series diverges (we will see how to show this later on).  "
},
{
  "id": "subsec-harmonic-series-8",
  "level": "2",
  "url": "sec-nth-term-test.html#subsec-harmonic-series-8",
  "type": "Example",
  "number": "7.1.11",
  "title": "Divergence of ln(1\/n).",
  "body": " Divergence of ln(1\/n)  Consider the series,   As , , and so , which is not 0. Therefore, by the th term test, the series diverges.  "
},
{
  "id": "subsec-nth-term-examples-2",
  "level": "2",
  "url": "sec-nth-term-test.html#subsec-nth-term-examples-2",
  "type": "Exercise Group",
  "number": "7.1.12",
  "title": "nth Term Test (★).",
  "body": " nth Term Test (★)  Use the th term test to determine if each series diverges, or if the test is inconclusive.  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Inconclusive, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  "
},
{
  "id": "subsec-nth-term-examples-3",
  "level": "2",
  "url": "sec-nth-term-test.html#subsec-nth-term-examples-3",
  "type": "Exercise Group",
  "number": "7.1.13",
  "title": "nth Term Test (★★).",
  "body": " nth Term Test (★★)  Use the th term test to determine if each series diverges, or if the test is inconclusive.  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Diverges, because  Inconclusive, because  Diverges, because  Diverges, because  "
},
{
  "id": "subsec-nth-term-examples-4",
  "level": "2",
  "url": "sec-nth-term-test.html#subsec-nth-term-examples-4",
  "type": "Exercise Group",
  "number": "7.1.14",
  "title": "nth Term Test (★★★).",
  "body": " nth Term Test (★★★)  Use the th term test to determine if each series diverges, or if the test is inconclusive.  Diverges, because  Diverges, because  Inconclusive, because  Rewrite as and use . Diverges, because  Rewrite as and use . Diverges, because  Recall that . Diverges, because  "
},
{
  "id": "subsec-nth-term-advanced-2",
  "level": "2",
  "url": "sec-nth-term-test.html#subsec-nth-term-advanced-2",
  "type": "Exercise Group",
  "number": "7.1.15",
  "title": "Advanced Examples (★★★★).",
  "body": " Advanced Examples (★★★★)  Use the th term test to determine if each series diverges, or if the test is inconclusive.  Rewrite as and use , or rewrite as and use . Diverges, because  Diverges  Rewrite as and use . Diverges, because  The numerator has factors of , while the denominator has factors decreasing from to 1, so the top grows faster. Or, rewrite as and notice every factor is at least 1, so the terms do not approach 0. Diverges, because  "
},
{
  "id": "sec-telescoping-series",
  "level": "1",
  "url": "sec-telescoping-series.html",
  "type": "Section",
  "number": "7.2",
  "title": "Telescoping Series",
  "body": " Telescoping Series   Besides geometric series, there is another special type of series called a telescoping series . Many telescoping series also have a finite sum that we can compute exactly, because of a cancellation pattern.  If a series has partial sums which are telescoping sums, then we can determine a closed-form formula for the partial sums, and evaluate the series using limits.   Sum of 1\/n(n+1)  Consider the series,   The term can be rewritten as two fractions, using partial fraction decomposition,   Solving for and , we get , so,   Then, consider the partial sums of the series, which are given by,   Notice that the s cancel out, the s also cancel out, etc. In general, each negative term is cancelled out by the positive term 1 term to the right. Then, the only terms that are not cancelled out are the leading and the ending . Therefore,   This is a formula which gives the partial sum of the series for any . In other words, this formula gives the sum of the first terms of the series. For example,   Recall that the sum of a series is the limit of its partial sums as . Notice that the partial sums are approaching 1. In particular, as ,     Multiplying the above sum by 2 gives a famous series,   The sequence are the so-called triangular numbers , so this series is the sum of the reciprocals of the triangular numbers. From above, its sum is,   This sum was posed to Leibniz in 1672 by Christiaan Huygens , Dutch mathematician and physicist. He evaluated it by considering the series divided by 2, then wrote it as a telescoping sum. Also, Jacob Bernoulli studied this series around 1689, an determined the sum to be 2.   In general, the idea is that if a series can be written as the difference between two terms that are similar, then most of them will cancel out, and we can find the sum of the series by finding the limit of the partial sums.   Sum of 1\/(n^2-1)  Consider the series,   We can also use partial fraction decomposition to split the term into two fractions, by factoring the denominator.   Solving for and , we get , so,   We can factor out the for simplicity, and focus on the part involving ,   Then, the partial sums are given by,   Then, expanding,   Notice that the s cancel, the s also cancel, etc. In general, each negative term is cancelled out by the positive term 3 terms to the right. Then, the only terms left are the leading , and the ending and . Then,   Then, as ,   Therefore, the series converges to .    The Bernoulli brothers found that,   However, they couldn't solve (a similar series, but without in the denominator), which is much more difficult to evaluate.    Telescoping with Gap 2  Consider the series,   Notice the series starts at , not . The partial sums are,   The s cancel out, s also, etc. In general, each negative term cancels out with the positive term 3 terms to the right. In the end, only the and are left, along with and . Then,   Then, as ,   Therefore, the series converges to .   Telescoping series don't always converge, as in the next example.   A Divergent Telescoping Series  Consider the series,   We can't use partial fraction decomposition here, but instead we use the logarithm property , to rewrite it as,   Notice again that we have the difference between 2 terms that are similar. The partial sums are,   Each of the negative terms is cancelled out by the positive term 1 term to the right. Then, the only terms that are not cancelled out are the leading (recall ) and the ending . Therefore,   Then, as ,   Therefore, the series diverges to .     Summary of Telescoping Series    Rewrite the term as a difference of 2 terms (if it isn't already), often using partial fraction decomposition.  Write out the first few terms (like ), and the last few terms ( ) to see the cancellation pattern.  Observe the cancellation pattern : Each positive term cancels out with the negative term 1\/2\/3\/4 to its right . Cancel out the terms. Typically, you'll be left with a few at the start, and a few at the end.  Take the limit of the simplified partial sum as .    You can write out as many terms as you need to recognize the pattern. If the pattern is not immediately obvious, then try writing out more terms.  To recognize that a series is telescoping, the 2 main things to look for are:  Are two similar terms being subtracted?  Or, can you do partial fraction decomposition?      Examples   Telescoping Series (★)  Find the sum of each telescoping series, or show that it diverges.      Diverges to   Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .    Telescoping Series (★)  Find the sum of each telescoping series, or show that it diverges.  Partial fractions, ,  Partial fractions, ,  Partial fractions, ,  Partial fractions, ,    Partial Fractions (★★)  Find the sum of each telescoping series, or show that it diverges.  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .    Partial Fractions (★★)  Find the sum of each telescoping series using partial fractions.  Partial fractions,  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .    Mixed Telescoping (★★)  Find the sum of each telescoping series, or show that it diverges.    Diverges to   Log property, Diverges to   Diverges to      Mixed Telescoping (★★★)  Find the sum of each telescoping series, or show that it diverges.  Partial fractions, .   Diverges  Partial fractions, .        Advanced Examples   Advanced Telescoping (★★★)  Find the sum of each telescoping series, or show that it diverges.  Partial fractions, .  Partial fractions, .  Log property, Diverges to  Partial fractions, ,    Special Functions (★★★)  Find the sum of each telescoping series, or show that it diverges.    Simplify, .  Log product.    Parametric Series (★★★)  Find the sum of each telescoping series involving parameters.  , where is a positive integer Partial fractions.  , where is a positive integer Partial fractions.    "
},
{
  "id": "sec-telescoping-series-2-1",
  "level": "2",
  "url": "sec-telescoping-series.html#sec-telescoping-series-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "telescoping series "
},
{
  "id": "sec-telescoping-series-2-3",
  "level": "2",
  "url": "sec-telescoping-series.html#sec-telescoping-series-2-3",
  "type": "Example",
  "number": "7.2.1",
  "title": "Sum of 1\/n(n+1).",
  "body": " Sum of 1\/n(n+1)  Consider the series,   The term can be rewritten as two fractions, using partial fraction decomposition,   Solving for and , we get , so,   Then, consider the partial sums of the series, which are given by,   Notice that the s cancel out, the s also cancel out, etc. In general, each negative term is cancelled out by the positive term 1 term to the right. Then, the only terms that are not cancelled out are the leading and the ending . Therefore,   This is a formula which gives the partial sum of the series for any . In other words, this formula gives the sum of the first terms of the series. For example,   Recall that the sum of a series is the limit of its partial sums as . Notice that the partial sums are approaching 1. In particular, as ,   "
},
{
  "id": "sec-telescoping-series-2-4",
  "level": "2",
  "url": "sec-telescoping-series.html#sec-telescoping-series-2-4",
  "type": "Remark",
  "number": "7.2.2",
  "title": "",
  "body": " Multiplying the above sum by 2 gives a famous series,   The sequence are the so-called triangular numbers , so this series is the sum of the reciprocals of the triangular numbers. From above, its sum is,   This sum was posed to Leibniz in 1672 by Christiaan Huygens , Dutch mathematician and physicist. He evaluated it by considering the series divided by 2, then wrote it as a telescoping sum. Also, Jacob Bernoulli studied this series around 1689, an determined the sum to be 2.  "
},
{
  "id": "sec-telescoping-series-2-6",
  "level": "2",
  "url": "sec-telescoping-series.html#sec-telescoping-series-2-6",
  "type": "Example",
  "number": "7.2.3",
  "title": "Sum of 1\/(n^2-1).",
  "body": " Sum of 1\/(n^2-1)  Consider the series,   We can also use partial fraction decomposition to split the term into two fractions, by factoring the denominator.   Solving for and , we get , so,   We can factor out the for simplicity, and focus on the part involving ,   Then, the partial sums are given by,   Then, expanding,   Notice that the s cancel, the s also cancel, etc. In general, each negative term is cancelled out by the positive term 3 terms to the right. Then, the only terms left are the leading , and the ending and . Then,   Then, as ,   Therefore, the series converges to .  "
},
{
  "id": "sec-telescoping-series-2-7",
  "level": "2",
  "url": "sec-telescoping-series.html#sec-telescoping-series-2-7",
  "type": "Remark",
  "number": "7.2.4",
  "title": "",
  "body": " The Bernoulli brothers found that,   However, they couldn't solve (a similar series, but without in the denominator), which is much more difficult to evaluate.  "
},
{
  "id": "sec-telescoping-series-2-8",
  "level": "2",
  "url": "sec-telescoping-series.html#sec-telescoping-series-2-8",
  "type": "Example",
  "number": "7.2.5",
  "title": "Telescoping with Gap 2.",
  "body": " Telescoping with Gap 2  Consider the series,   Notice the series starts at , not . The partial sums are,   The s cancel out, s also, etc. In general, each negative term cancels out with the positive term 3 terms to the right. In the end, only the and are left, along with and . Then,   Then, as ,   Therefore, the series converges to .  "
},
{
  "id": "sec-telescoping-series-2-10",
  "level": "2",
  "url": "sec-telescoping-series.html#sec-telescoping-series-2-10",
  "type": "Example",
  "number": "7.2.6",
  "title": "A Divergent Telescoping Series.",
  "body": " A Divergent Telescoping Series  Consider the series,   We can't use partial fraction decomposition here, but instead we use the logarithm property , to rewrite it as,   Notice again that we have the difference between 2 terms that are similar. The partial sums are,   Each of the negative terms is cancelled out by the positive term 1 term to the right. Then, the only terms that are not cancelled out are the leading (recall ) and the ending . Therefore,   Then, as ,   Therefore, the series diverges to .  "
},
{
  "id": "subsec-telescoping-examples-2",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-examples-2",
  "type": "Exercise Group",
  "number": "7.2.7",
  "title": "Telescoping Series (★).",
  "body": " Telescoping Series (★)  Find the sum of each telescoping series, or show that it diverges.      Diverges to   Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  "
},
{
  "id": "subsec-telescoping-examples-3",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-examples-3",
  "type": "Exercise Group",
  "number": "7.2.8",
  "title": "Telescoping Series (★).",
  "body": " Telescoping Series (★)  Find the sum of each telescoping series, or show that it diverges.  Partial fractions, ,  Partial fractions, ,  Partial fractions, ,  Partial fractions, ,  "
},
{
  "id": "subsec-telescoping-examples-4",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-examples-4",
  "type": "Exercise Group",
  "number": "7.2.9",
  "title": "Partial Fractions (★★).",
  "body": " Partial Fractions (★★)  Find the sum of each telescoping series, or show that it diverges.  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  "
},
{
  "id": "subsec-telescoping-examples-5",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-examples-5",
  "type": "Exercise Group",
  "number": "7.2.10",
  "title": "Partial Fractions (★★).",
  "body": " Partial Fractions (★★)  Find the sum of each telescoping series using partial fractions.  Partial fractions,  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  Partial fractions, .  "
},
{
  "id": "subsec-telescoping-examples-6",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-examples-6",
  "type": "Exercise Group",
  "number": "7.2.11",
  "title": "Mixed Telescoping (★★).",
  "body": " Mixed Telescoping (★★)  Find the sum of each telescoping series, or show that it diverges.    Diverges to   Log property, Diverges to   Diverges to    "
},
{
  "id": "subsec-telescoping-examples-7",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-examples-7",
  "type": "Exercise Group",
  "number": "7.2.12",
  "title": "Mixed Telescoping (★★★).",
  "body": " Mixed Telescoping (★★★)  Find the sum of each telescoping series, or show that it diverges.  Partial fractions, .   Diverges  Partial fractions, .     "
},
{
  "id": "subsec-telescoping-advanced-2",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-advanced-2",
  "type": "Exercise Group",
  "number": "7.2.13",
  "title": "Advanced Telescoping (★★★).",
  "body": " Advanced Telescoping (★★★)  Find the sum of each telescoping series, or show that it diverges.  Partial fractions, .  Partial fractions, .  Log property, Diverges to  Partial fractions, ,  "
},
{
  "id": "subsec-telescoping-advanced-3",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-advanced-3",
  "type": "Exercise Group",
  "number": "7.2.14",
  "title": "Special Functions (★★★).",
  "body": " Special Functions (★★★)  Find the sum of each telescoping series, or show that it diverges.    Simplify, .  Log product.  "
},
{
  "id": "subsec-telescoping-advanced-4",
  "level": "2",
  "url": "sec-telescoping-series.html#subsec-telescoping-advanced-4",
  "type": "Exercise Group",
  "number": "7.2.15",
  "title": "Parametric Series (★★★).",
  "body": " Parametric Series (★★★)  Find the sum of each telescoping series involving parameters.  , where is a positive integer Partial fractions.  , where is a positive integer Partial fractions.  "
},
{
  "id": "sec-summary-of-series",
  "level": "1",
  "url": "sec-summary-of-series.html",
  "type": "Section",
  "number": "7.3",
  "title": "Summary of Series",
  "body": " Summary of Series   In previous sections, we explored various methods for determining if an infinite series converges or diverges. Also, in a few limited cases, it is possible to determine the exact value of the convergent series.  The culmination of the series chapter is to be able to take a given series and determine if it converges or diverges. Most problems won't tell you which test to use, so you'll have to be able to use pattern recognition to figure out which test applies. This is similar to how evaluating integrals involves pattern recognition for which technique to use. For each of these questions, you should:    State convergence or divergence,  Specify which test you used, and,  Why it can be applied.      Choosing Which Test to Use      Do the terms not approach 0?   If or the limit does not exist, use the th-term test for divergence: the series diverges immediately.     Are there exponents of ?  Could be a geometric series . Rewrite in the form . With common ratio ,     converges   diverges    The sum is (if it converges)     Are two similar terms being subtracted? Or can you do partial-fraction decomposition ? Could be telescoping. Write the partial sum explicitly, then take . Often used for simple rational functions, or with quadratic denominators that are factorable.     Can it be written as a power of ?   Consider the -series . Use the -series test: converges if , diverges if . Should be second-nature in order to help with the comparison tests.     Is there a fraction, with a numerator or denominator with more than one term? Especially a rational function, or generally terms involving fractions. Consider comparison tests . Use asymptotic comparison (keeping only the dominant term). Use the direct or limit comparison test: compare to a simpler series (usually a -series or geometric).    Use direct comparison, if it's easy enough.  Use limit comparison if direct comparison is too difficult. Calculate . If , then and behave the same.       Has factorials ( ) and\/or exponentials ( )? Especially mixed with powers ( ) or double exponentials ( ).   Use the ratio test : compute .     converges (absolutely)   diverges   inconclusive (try another test)       Has a double power? With in the exponent and  in the base (like or of the form ).   Use the root test : compute .     converges (absolutely)   diverges   inconclusive (try another test)    Note: Don't confuse this with a geometric series , which has a constant base.     Has an alternating factor (like or )?    Use the alternating series test : if and is decreasing, then the series converges (conditionally).     Can be integrated easily, maybe using -substitution?  Use the integral test : convergence of is the same as .       Overall Remarks    Some series can be shown to converge or diverge using multiple different tests (which give you the same conclusion). However, one method may be easier or harder than the other.  Always check if the terms approach 0. The divergence test is the easiest to apply (because it only involves taking a limit), and it can lead to a quick conclusion of divergence. It is often forgotten by students.     "
},
{
  "id": "sec-series-review",
  "level": "1",
  "url": "sec-series-review.html",
  "type": "Section",
  "number": "7.4",
  "title": "Series Review",
  "body": " Series Review   The three main question types for series (and sequences) problems are:  Find the limit of the sequence, or determine if the sequence diverges.  Determine if series converges or diverges.  Find the value of the sum of the series, or determine if it diverges.  Determine if series converges absolutely, converges conditionally, or diverges.      Exercises    Limit of sequences   Find the limit of each sequence, or determine if the sequence diverges.                                                                                                                                 Convergence of series   Determine if each series converges or diverges.                                             Sum of a series   Find the value of the sum of each series, or determine if it diverges. Simplify your answer completely.                        Absolute convergence and conditional convergence   Determine if each series converges absolutely, converges conditionally, or diverges.                     "
},
{
  "id": "sec-series-review-3-2-1-3",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-3",
  "type": "Exercise",
  "number": "7.4.1.1",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-4",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-4",
  "type": "Exercise",
  "number": "7.4.1.2",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-5",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-5",
  "type": "Exercise",
  "number": "7.4.1.3",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-6",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-6",
  "type": "Exercise",
  "number": "7.4.1.4",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-7",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-7",
  "type": "Exercise",
  "number": "7.4.1.5",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-8",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-8",
  "type": "Exercise",
  "number": "7.4.1.6",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-9",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-9",
  "type": "Exercise",
  "number": "7.4.1.7",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-10",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-10",
  "type": "Exercise",
  "number": "7.4.1.8",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-11",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-11",
  "type": "Exercise",
  "number": "7.4.1.9",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-12",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-12",
  "type": "Exercise",
  "number": "7.4.1.10",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-13",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-13",
  "type": "Exercise",
  "number": "7.4.1.11",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-14",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-14",
  "type": "Exercise",
  "number": "7.4.1.12",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-15",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-15",
  "type": "Exercise",
  "number": "7.4.1.13",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-16",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-16",
  "type": "Exercise",
  "number": "7.4.1.14",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-17",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-17",
  "type": "Exercise",
  "number": "7.4.1.15",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-18",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-18",
  "type": "Exercise",
  "number": "7.4.1.16",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-19",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-19",
  "type": "Exercise",
  "number": "7.4.1.17",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-20",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-20",
  "type": "Exercise",
  "number": "7.4.1.18",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-21",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-21",
  "type": "Exercise",
  "number": "7.4.1.19",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-22",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-22",
  "type": "Exercise",
  "number": "7.4.1.20",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-23",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-23",
  "type": "Exercise",
  "number": "7.4.1.21",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-24",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-24",
  "type": "Exercise",
  "number": "7.4.1.22",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-25",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-25",
  "type": "Exercise",
  "number": "7.4.1.23",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-26",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-26",
  "type": "Exercise",
  "number": "7.4.1.24",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-27",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-27",
  "type": "Exercise",
  "number": "7.4.1.25",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-28",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-28",
  "type": "Exercise",
  "number": "7.4.1.26",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-29",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-29",
  "type": "Exercise",
  "number": "7.4.1.27",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-30",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-30",
  "type": "Exercise",
  "number": "7.4.1.28",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-31",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-31",
  "type": "Exercise",
  "number": "7.4.1.29",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-32",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-32",
  "type": "Exercise",
  "number": "7.4.1.30",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-33",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-33",
  "type": "Exercise",
  "number": "7.4.1.31",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-34",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-34",
  "type": "Exercise",
  "number": "7.4.1.32",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-35",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-35",
  "type": "Exercise",
  "number": "7.4.1.33",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-36",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-36",
  "type": "Exercise",
  "number": "7.4.1.34",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-37",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-37",
  "type": "Exercise",
  "number": "7.4.1.35",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-38",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-38",
  "type": "Exercise",
  "number": "7.4.1.36",
  "title": "",
  "body": "      "
},
{
  "id": "sec-series-review-3-2-1-39",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-39",
  "type": "Exercise",
  "number": "7.4.1.37",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-40",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-40",
  "type": "Exercise",
  "number": "7.4.1.38",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-41",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-41",
  "type": "Exercise",
  "number": "7.4.1.39",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-1-42",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-1-42",
  "type": "Exercise",
  "number": "7.4.1.40",
  "title": "",
  "body": "  "
},
{
  "id": "sec-series-review-3-2-2-3",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-3",
  "type": "Exercise",
  "number": "7.4.1.41",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-4",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-4",
  "type": "Exercise",
  "number": "7.4.1.42",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-5",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-5",
  "type": "Exercise",
  "number": "7.4.1.43",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-6",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-6",
  "type": "Exercise",
  "number": "7.4.1.44",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-7",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-7",
  "type": "Exercise",
  "number": "7.4.1.45",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-8",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-8",
  "type": "Exercise",
  "number": "7.4.1.46",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-9",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-9",
  "type": "Exercise",
  "number": "7.4.1.47",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-10",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-10",
  "type": "Exercise",
  "number": "7.4.1.48",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-11",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-11",
  "type": "Exercise",
  "number": "7.4.1.49",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-12",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-12",
  "type": "Exercise",
  "number": "7.4.1.50",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-13",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-13",
  "type": "Exercise",
  "number": "7.4.1.51",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-14",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-14",
  "type": "Exercise",
  "number": "7.4.1.52",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-15",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-15",
  "type": "Exercise",
  "number": "7.4.1.53",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-16",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-16",
  "type": "Exercise",
  "number": "7.4.1.54",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-17",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-17",
  "type": "Exercise",
  "number": "7.4.1.55",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-18",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-18",
  "type": "Exercise",
  "number": "7.4.1.56",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-19",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-19",
  "type": "Exercise",
  "number": "7.4.1.57",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-20",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-20",
  "type": "Exercise",
  "number": "7.4.1.58",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-21",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-21",
  "type": "Exercise",
  "number": "7.4.1.59",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-22",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-22",
  "type": "Exercise",
  "number": "7.4.1.60",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-23",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-23",
  "type": "Exercise",
  "number": "7.4.1.61",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-24",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-24",
  "type": "Exercise",
  "number": "7.4.1.62",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-25",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-25",
  "type": "Exercise",
  "number": "7.4.1.63",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-26",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-26",
  "type": "Exercise",
  "number": "7.4.1.64",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-27",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-27",
  "type": "Exercise",
  "number": "7.4.1.65",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-28",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-28",
  "type": "Exercise",
  "number": "7.4.1.66",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-29",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-29",
  "type": "Exercise",
  "number": "7.4.1.67",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-30",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-30",
  "type": "Exercise",
  "number": "7.4.1.68",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-31",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-31",
  "type": "Exercise",
  "number": "7.4.1.69",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-32",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-32",
  "type": "Exercise",
  "number": "7.4.1.70",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-33",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-33",
  "type": "Exercise",
  "number": "7.4.1.71",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-34",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-34",
  "type": "Exercise",
  "number": "7.4.1.72",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-35",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-35",
  "type": "Exercise",
  "number": "7.4.1.73",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-36",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-36",
  "type": "Exercise",
  "number": "7.4.1.74",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-37",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-37",
  "type": "Exercise",
  "number": "7.4.1.75",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-38",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-38",
  "type": "Exercise",
  "number": "7.4.1.76",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-39",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-39",
  "type": "Exercise",
  "number": "7.4.1.77",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-40",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-40",
  "type": "Exercise",
  "number": "7.4.1.78",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-41",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-41",
  "type": "Exercise",
  "number": "7.4.1.79",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-2-42",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-2-42",
  "type": "Exercise",
  "number": "7.4.1.80",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-3",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-3",
  "type": "Exercise",
  "number": "7.4.1.81",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-4",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-4",
  "type": "Exercise",
  "number": "7.4.1.82",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-5",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-5",
  "type": "Exercise",
  "number": "7.4.1.83",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-6",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-6",
  "type": "Exercise",
  "number": "7.4.1.84",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-7",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-7",
  "type": "Exercise",
  "number": "7.4.1.85",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-8",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-8",
  "type": "Exercise",
  "number": "7.4.1.86",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-9",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-9",
  "type": "Exercise",
  "number": "7.4.1.87",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-10",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-10",
  "type": "Exercise",
  "number": "7.4.1.88",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-11",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-11",
  "type": "Exercise",
  "number": "7.4.1.89",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-12",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-12",
  "type": "Exercise",
  "number": "7.4.1.90",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-13",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-13",
  "type": "Exercise",
  "number": "7.4.1.91",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-14",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-14",
  "type": "Exercise",
  "number": "7.4.1.92",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-15",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-15",
  "type": "Exercise",
  "number": "7.4.1.93",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-16",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-16",
  "type": "Exercise",
  "number": "7.4.1.94",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-17",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-17",
  "type": "Exercise",
  "number": "7.4.1.95",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-18",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-18",
  "type": "Exercise",
  "number": "7.4.1.96",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-19",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-19",
  "type": "Exercise",
  "number": "7.4.1.97",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-20",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-20",
  "type": "Exercise",
  "number": "7.4.1.98",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-3-21",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-3-21",
  "type": "Exercise",
  "number": "7.4.1.99",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-3",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-3",
  "type": "Exercise",
  "number": "7.4.1.100",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-4",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-4",
  "type": "Exercise",
  "number": "7.4.1.101",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-5",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-5",
  "type": "Exercise",
  "number": "7.4.1.102",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-6",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-6",
  "type": "Exercise",
  "number": "7.4.1.103",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-7",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-7",
  "type": "Exercise",
  "number": "7.4.1.104",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-8",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-8",
  "type": "Exercise",
  "number": "7.4.1.105",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-9",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-9",
  "type": "Exercise",
  "number": "7.4.1.106",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-10",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-10",
  "type": "Exercise",
  "number": "7.4.1.107",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-11",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-11",
  "type": "Exercise",
  "number": "7.4.1.108",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-12",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-12",
  "type": "Exercise",
  "number": "7.4.1.109",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-13",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-13",
  "type": "Exercise",
  "number": "7.4.1.110",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-14",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-14",
  "type": "Exercise",
  "number": "7.4.1.111",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-15",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-15",
  "type": "Exercise",
  "number": "7.4.1.112",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-16",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-16",
  "type": "Exercise",
  "number": "7.4.1.113",
  "title": "",
  "body": ""
},
{
  "id": "sec-series-review-3-2-4-17",
  "level": "2",
  "url": "sec-series-review.html#sec-series-review-3-2-4-17",
  "type": "Exercise",
  "number": "7.4.1.114",
  "title": "",
  "body": ""
},
{
  "id": "sec-power-series",
  "level": "1",
  "url": "sec-power-series.html",
  "type": "Section",
  "number": "8.1",
  "title": "Power Series",
  "body": " Power Series    Interval of Convergence of Power Series Summary  To determine the interval of convergence of a power series:      Determine the open interval where the series converges .  Use the ratio test (or root test).    Ratio test: converges if .  Root test: converges if .    Solve the resulting inequality to find the (open) interval where the series converges, which will always be of the form , where is the radius of convergence.     Test the endpoints separately . Check the convergence of the series at and by substituting these values into the original series, and using a suitable test or the convergence or divergence of a known series. Some common series forms you'll see:    Harmonic series  Alternating harmonic series  Divergence test (terms don't approach 0)   -series  Alternating series test (alternating series whose terms approach 0)    (If or , there are no endpoints to test)     Form the complete interval of convergence , by combining the interval from step 2 and the endpoints from step 3.     Remarks:    Often, when testing the endpoints, the two values of will lead to a very similar series. Contrasting where they are different can help you think about which converges and\/or which diverges.  The ratio test is used for about 90% of all examples. However, sometimes both can be used, and the root test uses easier algebra, particularly when there are a lot of exponents of .  Note that with the ratio test (or root test), the limit is with respect to , and so is a constant with respect to the limit.      Examples    Find the interval of convergence and radius of convergence of each series.                                                                                         Advanced Examples    Find the interval of convergence and radius of convergence of each series.       (where )  (where )                 (where is a positive integer)        Find the radius of convergence of each power series.              Find the interval of convergence and radius of convergence of each series. Then, find the sum of the series for in that interval.     .      The series is geometric.     , converges to .     "
},
{
  "id": "sec-power-series-3-2",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-3-2",
  "type": "Checkpoint",
  "number": "8.1.1",
  "title": "",
  "body": "  Find the interval of convergence and radius of convergence of each series.                                                                                      "
},
{
  "id": "sec-power-series-4-2",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-4-2",
  "type": "Checkpoint",
  "number": "8.1.2",
  "title": "",
  "body": "  Find the interval of convergence and radius of convergence of each series.       (where )  (where )                 (where is a positive integer)     "
},
{
  "id": "sec-power-series-4-3",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-4-3",
  "type": "Checkpoint",
  "number": "8.1.3",
  "title": "",
  "body": "  Find the radius of convergence of each power series.           "
},
{
  "id": "sec-power-series-4-4",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-4-4",
  "type": "Checkpoint",
  "number": "8.1.4",
  "title": "",
  "body": "  Find the interval of convergence and radius of convergence of each series. Then, find the sum of the series for in that interval.     .      The series is geometric.     , converges to .   "
},
{
  "id": "sec-representation-of-functions-with-power-series",
  "level": "1",
  "url": "sec-representation-of-functions-with-power-series.html",
  "type": "Section",
  "number": "8.2",
  "title": "Representation of Functions with Power Series",
  "body": " Representation of Functions with Power Series   Power series can be used to represent certain types of functions.    Motivational Example: Geometric Series  The first and simplest example we already know is the geometric series,   This equation represents the function as the power series (as long as ), and so we say that is the power series representation of . Consider this Desmos applet: Geometric Series Power Series . Recall that the sum of a series is the limit of its sequence of partial sums. Then, if we write to be the partial sum,   Then, as the number of terms increases (as increases), the sum becomes a better and better approximation for the function (where ).    Power Series as an Approximation  In general, for a function with a power series, a partial sum of the power series can be used to approximate the function (within its interval of convergence). That is, a function with a power series can be approximated by its (partial) power series, a polynomial of degree ,   In general, the approximation improves if we add more terms, i.e. as .    Power Series Representation of Functions  The geometric series can be used to find power series representations of other related functions. The idea is to write the function in the form , where is any expression, and then apply the geometric series formula.   For the function , it just has a positive instead of a negative . We can write as , and apply the geometric series,   Note that typically, we split up the from the power of , to more clearly separate the coefficient in front from the power.   For the interval of convergence, we could use the ratio test, but it is unnecessary, because we know that a geometric series converges precisely when . In this case, it is , so if , or , or .    Consider . Here, there is instead of , and it is also positive instead of negative. So, we can write,   This converges if , or , or .    Consider . To make the denominator into the form , we need to have a 1, so we need to factor out a 4,   This converges if , or , or .    Consider . First, separate the to the side, and then write the positive as ,      Examples    Find the power series representation for each function (centered at 0), and find its interval of convergence.                                       .    .      .                                       .    , IOC .      .    , IOC .      .    , IOC .      (where )       "
},
{
  "id": "sec-representation-of-functions-with-power-series-5-3",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-5-3",
  "type": "Example",
  "number": "8.2.1",
  "title": "",
  "body": " For the function , it just has a positive instead of a negative . We can write as , and apply the geometric series,   Note that typically, we split up the from the power of , to more clearly separate the coefficient in front from the power.   For the interval of convergence, we could use the ratio test, but it is unnecessary, because we know that a geometric series converges precisely when . In this case, it is , so if , or , or .  "
},
{
  "id": "sec-representation-of-functions-with-power-series-5-4",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-5-4",
  "type": "Example",
  "number": "8.2.2",
  "title": "",
  "body": " Consider . Here, there is instead of , and it is also positive instead of negative. So, we can write,   This converges if , or , or .  "
},
{
  "id": "sec-representation-of-functions-with-power-series-5-5",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-5-5",
  "type": "Example",
  "number": "8.2.3",
  "title": "",
  "body": " Consider . To make the denominator into the form , we need to have a 1, so we need to factor out a 4,   This converges if , or , or .  "
},
{
  "id": "sec-representation-of-functions-with-power-series-5-6",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-5-6",
  "type": "Example",
  "number": "8.2.4",
  "title": "",
  "body": " Consider . First, separate the to the side, and then write the positive as ,   "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-2",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-2",
  "type": "Exercise",
  "number": "8.2.4.1",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-3",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-3",
  "type": "Exercise",
  "number": "8.2.4.2",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-4",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-4",
  "type": "Exercise",
  "number": "8.2.4.3",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-5",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-5",
  "type": "Exercise",
  "number": "8.2.4.4",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-6",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-6",
  "type": "Exercise",
  "number": "8.2.4.5",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-7",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-7",
  "type": "Exercise",
  "number": "8.2.4.6",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-8",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-8",
  "type": "Exercise",
  "number": "8.2.4.7",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-9",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-9",
  "type": "Exercise",
  "number": "8.2.4.8",
  "title": "",
  "body": "  .    .   "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-10",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-10",
  "type": "Exercise",
  "number": "8.2.4.9",
  "title": "",
  "body": "  .      "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-11",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-11",
  "type": "Exercise",
  "number": "8.2.4.10",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-12",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-12",
  "type": "Exercise",
  "number": "8.2.4.11",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-13",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-13",
  "type": "Exercise",
  "number": "8.2.4.12",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-14",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-14",
  "type": "Exercise",
  "number": "8.2.4.13",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-15",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-15",
  "type": "Exercise",
  "number": "8.2.4.14",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-16",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-16",
  "type": "Exercise",
  "number": "8.2.4.15",
  "title": "",
  "body": "    "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-17",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-17",
  "type": "Exercise",
  "number": "8.2.4.16",
  "title": "",
  "body": "  .    , IOC .   "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-18",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-18",
  "type": "Exercise",
  "number": "8.2.4.17",
  "title": "",
  "body": "  .    , IOC .   "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-19",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-19",
  "type": "Exercise",
  "number": "8.2.4.18",
  "title": "",
  "body": "  .    , IOC .   "
},
{
  "id": "sec-representation-of-functions-with-power-series-6-2-1-20",
  "level": "2",
  "url": "sec-representation-of-functions-with-power-series.html#sec-representation-of-functions-with-power-series-6-2-1-20",
  "type": "Exercise",
  "number": "8.2.4.19",
  "title": "",
  "body": "  (where )   "
},
{
  "id": "sec-differentiation-and-integration-of-power-series",
  "level": "1",
  "url": "sec-differentiation-and-integration-of-power-series.html",
  "type": "Section",
  "number": "8.3",
  "title": "Differentiation and Integration of Power Series",
  "body": " Differentiation and Integration of Power Series   One of the reasons that power series are so useful is that it turns out that differentiation and integration (the basic operations of calculus) can be applied to power series in a fairly simple way.  In particular, power series behave like polynomials (on their interval of convergence). This means that you can take their derivatives as if they were a polynomial, i.e. using the power rule, and differentiating term-by-term,   Similarly, integrals (or antiderivatives) can be done with the power rule, and done term-by-term,   It is not immediately obvious that the sum rule for derivatives can work here, since there is an infinite number of terms, but in fact, it does.    Differentiation and Integration of Power Series  Consider a power series which converges on . This means that it defines a function of ,   with domain . Since this is a function, we can take its derivative. In fact, it can be done like a polynomial,   In summation notation, this can be thought of as the derivative being able to be brought ``through\" the summation sign,   The last line comes from applying the power rule. Note the summation now starts at instead of , because the term (which is ) vanishes after taking the derivative. In summary,     Differentiation of power series term-by-term . Let be a power series that converges on , and let on this interval. Then, is differentiable on , and can be differentiated term by term. That is,        Integration of power series term-by-term . Let be a power series that converges on , and let on this interval. Then, is integrable on any closed subinterval of , and for , can be integrated term-by-term. That is,      The proofs of these theorems are beyond the scope, requiring more advanced and subtle analysis arguments.   These properties will allow us to find power series representations for a few more functions.  Note that the theorem says that the radius of convergence doesn't change, but not necessarily the interval of convergence. In particular, differentiating or integration can change convergence at the endpoints of the interval, in the following way:     With differentiation, one or both endpoints of convergence may be lost.    With integration, one or both endpoints may be gained.       Power Series of Arctangent  Recall that,   Then,   Then, taking the antiderivative of both sides,   To find , evaluate both sides at , to get , so . The series converges if , or , or .     For , the series is , which converges by the alternating series test.    For , we get the same series.     Thus, the series converges for . In summary,     Arctangent power series .       Power Series of the Logarithm  A power series for the logarithmic function can be found by integrating the geometric series. Recall that,   Then, integrating,   This provides a series representation of . Sometimes, the series is written with a shifted index, as . The series converges for , because the radius of convergence is still 1. However, we still have to check the endpoints, because endpoints can become convergent when you integrate.     For , , the alternating harmonic series, which converges.    For , , the harmonic series, which diverges.     Thus, the power series converges for .     Logarithm power series .     This gives a series for , which is the natural logarithm function, shifted left by one unit. For just the natural logarithm function , we can substitute with .   This results in a power series centered at , which converges for .    Derivative of Geometric Series  The geometric series can also be differentiated to obtain new series.   Recall the geometric series,   which converges on . Differentiating both sides gives a series for a new function,   which also converges on .    The previous example can be taken one step further. Start with the equation,   Differentiating both sides,   This gives a series for .     If you instead just wanted , you can divide both sides by 2,       This kind of creative reasoning can be used to find power series for very particular functions.   Consider the function . Notice that the denominator is similar to , except it is , and cubed. Then, the entire expression is multiplied by .  Start with the geometric series, and first replace with , to get in the denominator,   Then, differentiate both sides, like before,   Then, differentiate again,   Then, we want the numerator to be instead of 2, so we can divide both sides by 2, and multiply both sides by ,    In summary,   You probably don't want to try and memorize these formulas. The main idea is just that you can differentiate the geometric series to get power series representations for new, similar functions.     Find a power series representation for each function (using the geometric series), and determine its radius of convergence.      .    substitute with , differentiate, and multiply by .     , .       .    factor out 2 to get into the form , use the geometric series, differentiate two times, and multiply by .     , .       "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-3-9",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-3-9",
  "type": "Theorem",
  "number": "8.3.1",
  "title": "",
  "body": "   Differentiation of power series term-by-term . Let be a power series that converges on , and let on this interval. Then, is differentiable on , and can be differentiated term by term. That is,    "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-3-10",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-3-10",
  "type": "Theorem",
  "number": "8.3.2",
  "title": "",
  "body": "   Integration of power series term-by-term . Let be a power series that converges on , and let on this interval. Then, is integrable on any closed subinterval of , and for , can be integrated term-by-term. That is,    "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-3-11",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-3-11",
  "type": "Proof",
  "number": "8.3.1.1",
  "title": "",
  "body": " The proofs of these theorems are beyond the scope, requiring more advanced and subtle analysis arguments.  "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-4-11",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-4-11",
  "type": "Theorem",
  "number": "8.3.3",
  "title": "",
  "body": "   Arctangent power series .    "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-5-9",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-5-9",
  "type": "Theorem",
  "number": "8.3.4",
  "title": "",
  "body": "   Logarithm power series .    "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-6-3",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-6-3",
  "type": "Example",
  "number": "8.3.5",
  "title": "",
  "body": " Recall the geometric series,   which converges on . Differentiating both sides gives a series for a new function,   which also converges on .  "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-6-4",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-6-4",
  "type": "Example",
  "number": "8.3.6",
  "title": "",
  "body": " The previous example can be taken one step further. Start with the equation,   Differentiating both sides,   This gives a series for .     If you instead just wanted , you can divide both sides by 2,      "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-6-6",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-6-6",
  "type": "Example",
  "number": "8.3.7",
  "title": "",
  "body": " Consider the function . Notice that the denominator is similar to , except it is , and cubed. Then, the entire expression is multiplied by .  Start with the geometric series, and first replace with , to get in the denominator,   Then, differentiate both sides, like before,   Then, differentiate again,   Then, we want the numerator to be instead of 2, so we can divide both sides by 2, and multiply both sides by ,   "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-6-10-1-2",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-6-10-1-2",
  "type": "Exercise",
  "number": "8.3.4.1",
  "title": "",
  "body": "   .    substitute with , differentiate, and multiply by .     , .   "
},
{
  "id": "sec-differentiation-and-integration-of-power-series-6-10-1-3",
  "level": "2",
  "url": "sec-differentiation-and-integration-of-power-series.html#sec-differentiation-and-integration-of-power-series-6-10-1-3",
  "type": "Exercise",
  "number": "8.3.4.2",
  "title": "",
  "body": "   .    factor out 2 to get into the form , use the geometric series, differentiate two times, and multiply by .     , .   "
},
{
  "id": "sec-applications-of-taylor-series",
  "level": "1",
  "url": "sec-applications-of-taylor-series.html",
  "type": "Section",
  "number": "8.4",
  "title": "Applications of Taylor Series",
  "body": " Applications of Taylor Series    Evaluating Limits of Indeterminate Forms  Taylor series provide another method of evaluating limits of indeterminate forms like or . Previously, to do this, you learned:    Various algebraic techniques , like e.g. factoring, multiplying by the conjugate, or using trigonometric identities.  L'Hopital's rule , which is like a shortcut, that works in many situations.    However, there are some situations where L'Hopital's rule is complicated, because the derivatives involved are complicated. Taylor series give a more flexible, general, and simple method.  The broad idea is:    Replace each function with the first few terms of its Taylor series expansion.  Simplify and cancel.  Take the limit by substituting in the limit value.    Sometimes it is not obvious how many terms of the Taylor series to use. A good rule of thumb is 3 or 4 terms, but when in doubt, you can always include more terms. The dots ( ) stand for powers of greater than the last power that appears.   Evaluate each limit using series.                                    Finding Antiderivatives \/ Approximating Integrals with Series   Evaluate each indefinite integral as a power series, and find the radius of convergence.               (requires binomial series)    When evaluating an integral to a desired accuracy, there are 2 ways they will specify the accuracy:    Directly , saying you should have error less than , or less than .    Up to some decimal places , like accurate up to 3 decimal places, or 5 decimal places. Note that accurate up to decimal places basically means to keep the error below . For example:  2 decimal places   5 decimal places        There are 2 ways to bound the error:     Add terms one at a time until your calculator output is stable . Add the first term, then the 2nd, then the 3rd, and so on, one at a time. Each time, check if the decimal digits you care about stop changing. After they stay the same for 2 or 3 steps in a row, that is your answer.  This is the most naive and simple method, which will give you the correct answer for most exam problems. However, it is technically not rigorous, and gives misleading results in some rare tricky cases. To be more safe, you can add more terms to confirm that your answer is correct.     Alternating series error bound . If the series is alternating (which a lot of them are), then the error is bounded by the first omitted term. In other words, .  If you want error less than , then test values of such that is less than .  For example, if is less than , then adding terms up to is sufficient.  This method is more rigorous, and is how you can show your work.     Use power series to approximate each definite integral with the stated accuracy.   (six decimal places)  (six decimal places)  (four decimal places)  ( )  (six decimal places)  ( )  (six decimal places)  ( )  ( )  ( )  (four decimal places)  (four decimal places)  ( )     "
},
{
  "id": "sec-applications-of-taylor-series-2-8",
  "level": "2",
  "url": "sec-applications-of-taylor-series.html#sec-applications-of-taylor-series-2-8",
  "type": "Example",
  "number": "8.4.1",
  "title": "",
  "body": " Evaluate each limit using series.                                 "
},
{
  "id": "sec-applications-of-taylor-series-3-2",
  "level": "2",
  "url": "sec-applications-of-taylor-series.html#sec-applications-of-taylor-series-3-2",
  "type": "Example",
  "number": "8.4.2",
  "title": "",
  "body": " Evaluate each indefinite integral as a power series, and find the radius of convergence.               (requires binomial series)   "
},
{
  "id": "sec-applications-of-taylor-series-3-7",
  "level": "2",
  "url": "sec-applications-of-taylor-series.html#sec-applications-of-taylor-series-3-7",
  "type": "Example",
  "number": "8.4.3",
  "title": "",
  "body": " Use power series to approximate each definite integral with the stated accuracy.   (six decimal places)  (six decimal places)  (four decimal places)  ( )  (six decimal places)  ( )  (six decimal places)  ( )  ( )  ( )  (four decimal places)  (four decimal places)  ( )   "
},
{
  "id": "sec-summary-of-series-representation-of-functions",
  "level": "1",
  "url": "sec-summary-of-series-representation-of-functions.html",
  "type": "Section",
  "number": "8.5",
  "title": "Summary",
  "body": " Summary    Common Maclaurin Series     Key Skills   Find interval of convergence and radius of convergence of a power series.  Find power series representation of a function, and determine interval of convergence.  Evaluate a limit, using series.  Find an antiderivative of a function as a power series, using series.  Approximate an integral, with some accuracy, using series.     More Maclaurin Series    "
},
{
  "id": "ch-differential-equations",
  "level": "1",
  "url": "ch-differential-equations.html",
  "type": "Chapter",
  "number": "9",
  "title": "Differential Equations",
  "body": " Differential Equations     "
},
{
  "id": "sec-line-integrals",
  "level": "1",
  "url": "sec-line-integrals.html",
  "type": "Section",
  "number": "10.1",
  "title": "Line Integrals",
  "body": " Line Integrals   Motivation for Line Integrals  Recall that we have considered various types of integrals.   The definite integral is an integral over an interval in  A double integral is an integral over a region in  A triple integral is an integral over a region in .   Intuitively,   The integral (where ) can be thought of as summing up small changes in , over the interval .  More generally, the integral can be thought of as summing up the products and a small change in , over .   Physically, this can be thought of as a quantity distributed along the -axis between and , with line density at each point , and finding the total quantity by summing up, over , the products,   In a similar way,   Double integrals can be thought of as summing up the products of function values and small pieces of area , over the region .  Triple integrals can be thought of as summing up the products of function values and small pieces of volume , over the region .   In fact, to be consistent with the double and triple integral notation, we could write as , where is the interval of integration .  All integrals share the theme of being a sum, over a domain, of a product of a function with a small piece of that domain. Here, we will consider a line integral , which is an integral over a curve.    Line Integrals  Consider a mass distributed along a curve in the plane or 3-space, with mass density at each point along the curve. For example, a wire with varying mass density along its length. We want to find the total mass of the wire. To do this, we can find the sum, along the curve, of the product of the function value and a small segment of the curve.  Consider a curve in the plane, with parametrization , , and let be the density at each point . Partition the interval into . This partition divides the curve into small arcs (or subarcs ). On each arc, choose a sample point and let denote the arc length of the th piece, where .     Then, the mass of the th piece of the wire is approximately,   Then, the total mass of the wire is approximated by the sum of all the pieces,   This is a Riemann sum of with respect to arc length, so as (and the maximum ), the sum intuitively approaches the exact mass of the wire.   Line Integral   The line integral of along is given by,     If is the linear mass density (mass per unit length), then,   More generally, a line integral can represent any quantity distributed along a curve, with density at each point. For example,   Total charge along a wire with charge density  Total amount of some substance distributed along a curve with density .    Sometimes, we use the more compact notations for a line integral,     Recall that a curve is smooth if it has a parametrization such that is continuous and for all in the interval of parametrization.    If is piecewise smooth, and is continuous on , then the line integral will exist, and will be equal to the sum of the line integrals along each smooth arc.   If is a closed curve, then the line integral is often written with a circle on the integral sign, as   This is just for emphasis, and does not change the meaning of the integral.  Line integrals are actually better described as curve integrals , because they are integrals over a curve, which is not necessarily a line.    Geometric Interpretation of Line Integral  The line integral also has a geometric interpretation: it is the area of the vertical, curtain-like surface between the curve in the -plane and the curve above it. Intuitively, imagine a vertical wall or fence standing on the curve , whose height at each point is . The line integral gives the total area of one side of this wall. It's like a lateral surface area.     Each thin vertical strip of the curtain has approximate area (height times width). Summing all the strips and taking the limit gives the line integral .  This works as long as , otherwise the line integral can be thought of as a signed area (similar to the regular definite integral).  Here is a Desmos link, where you can visualize the line integral as a curtain, for any function and any curve: Line Integral Visualization .    Evaluating Line Integrals  The line integral of along is not a typical integral, because the variable of integration is the arc length parameter . To evaluate it, we need to express in terms of a parametrization of the curve.  Let be a curve with parametrization , .  Recall that the arc length of the curve is given by,   In particular, the arc length element is related to by,   In a similar way, the line integral of over can be expressed in terms of the parameter .    Let the density function be continuous on . Then, the line integral of over is given by,     From this perspective, arc length is a special case of the more general line integral. If the density function is , the line integral reduces to the arc length of the curve. All of this works as long as is smooth, or at least piecewise smooth, and is continuous on .   In fact, the value of the line integral is independent of the parametrization of , and its orientation. In other words, even if we traverse the curve in the opposite direction, the line integral will have the same value. This is unlike the standard , where reversing the limits of integration changes the sign of the integral. This is because the line integral is a sum of products of function values and arc length elements, and the arc length element is always positive, regardless of the direction of traversal.    The line integral is a generalization of the regular definite integral. In the special case where is the -axis from to , it can be parameterized by for , so . Then, the integral becomes,   This is just the usual definite integral of from to (labeling as ).   When setting up a line integral, often the most difficult part is finding a parametrization of the curve .    Line Integrals in Space  Line integrals can be extended to curves in 3-space. Again, consider a mass distributed along a curve in 3-space (like a wire), with mass density at each point . Then, the total mass of the wire can be found by summing up, along the curve, the products of the density and small segments of the curve. Let have parametrization , . Then,   Similarly, to evaluate this integral,   The integrals in the plane and in space can both be written in the compact form with vector notation,     Examples   True or False  Determine whether each statement is true or false.  If a curve has a parametric description , where is the arc length, then True    Line Integrals Along Given Paths ( )  Evaluate the line integral along the given path .  , ,  , where is the quarter-circle ,  , ,  , where is the line segment ,  , where is the unit circle ,  , where is the line segment ,  , where is the curve ,  , where is the curve ,  , where is the curve ,  , ,  , ,  , where is the curve , , for  Find the line integral of along the curve ,    Line Integrals in 3D ( )  Evaluate each line integral along the given path .  , ,  , ,  , where is the helix ,  , where is the circle ,  , where is the line segment from to  , where is parametrized by ,  , where is the straight-line segment , , , from to  , where is the straight-line segment , , , from to  along the curve ,  along the curve ,  over the straight-line segment from to  over the curve ,  , where is parametrized by ,  , ,  , ,  , where is the curve ,  , where is the semicircle ,  , where is parametrized by ,    Two Paths for ( )  Evaluate , where is  the straight-line segment , , from to  the parabolic curve , , from to    Line Integrals on Various Curves ( )  Evaluate each line integral, where is the given curve.  , where is the line segment from the origin to  , is the right half of the circle  , is the line segment from to  , is the arc of the curve from to  , where is the circle of radius 4 centered at  , where is the portion of the ellipse in the first quadrant, oriented counterclockwise    Integrating Functions Over Curves ( )  Integrate over the given curve .  , ,  , from to  , in the first quadrant from to  , in the first quadrant from to  Find the line integral of along the curve ,    Two Paths for ( )  Evaluate , where is  the straight-line segment , , from to  , where is the line segment from to and is the line segment from to    Scalar Line Integrals ( )  Evaluate each scalar line integral.  , where is the line segment from to  , where is the line segment from to  , where is the curve ,  , where is the line segment from to followed by the line segment from to  , where is the line segment from to  , where is the line segment from to followed by the line segment from to  , is the line segment from to  , is the line segment from to    for Various Paths ( )  Evaluate for each path .  : line segment from to ,  : line segment from to ,  : counterclockwise around the circle from to ,  : counterclockwise around the circle from to ,    for Various Paths ( )  Evaluate for each path .  : line segments from to and to , ; ,  : line segments from to and to , ; ,  : counterclockwise around the triangle with vertices , , and , ; , ; ,  : counterclockwise around the square with vertices , , , and , ; , ; , ; ,    Triangular Path in 3D ( )   Evaluate for the path shown in the figure.      Use the three line segments , , ; , ; , .     Triangular Path in 3D, Part 2 ( )   Evaluate for the path shown in the figure.      Use the three line segments , , ; , ; , .     Piecewise Path ( )   Integrate over the path followed by from to , where , , and , .      Use .     Piecewise Path ( )   Integrate over the path followed by followed by from to , where , , , , and , .      Use .     Closed Curve with Parabola and Line ( )   Evaluate , where is given in the accompanying figure.      Add the integrals over the line segment and the parabola .      Advanced Examples   Integral Over a Diagonal Line ( )  Integrate over the path ,     Integral Over a Circle in the -Plane ( )  Integrate over the circle ,     Integral Over a Square Path ( )   Evaluate , where is given in the accompanying figure.      Split the square into its four sides and add the four scalar line integrals.     Technology-Assisted Line Integrals ( )  Evaluate each line integral with respect to arc length, using technology.  , where has parametric equations , , ,  , where has parametric equations , , ,  , where has parametric equations , , ,  , where is the curve with parametric equations , , ,     Applications: Mass, Center of Mass, and Area   Mass of a Spring  Find the total mass of a spring with density in the shape of the circular helix , .      Mass of a Helix Spring  Find the total mass of a spring in the shape of the helix , , with density     Mass of a Wire  Find the total mass of the wire with density whose shape is modeled by .  , ,  , ,  , , ( )  , , ( )  , ,    Mass and Center of Mass  Find the mass and center of mass of each wire.  A thin wire is bent into the shape of a semicircle , . If the linear density is a constant , find the mass and center of mass of the wire , center of mass  A thin wire has the shape of the first-quadrant part of the circle with center at the origin and radius . If the density function is , find the mass and center of mass of the wire , center of mass  Find the mass and center of mass of a wire in the shape of the helix , , , , if the density at any point is equal to the square of the distance from the origin , center of mass    Center of Mass Formulas   Write the formulas for the center of mass of a thin wire in the shape of a space curve if the wire has density function , , ,  Find the center of mass of a wire in the shape of the helix , , , , if the density is a constant    Painting a Circular Fence  The base of a circular fence with radius 10 m is given by , . The height of the fence at position is given by the function , so the height varies from 3 m to 5 m. Suppose that 1 L of paint covers 100 m . Sketch the fence and determine how much paint is required to paint both sides of the fence.  Total area m , so the paint required is L L.    Area of a Winding Wall  Find the area of one side of the winding wall standing perpendicularly on the curve , , and beneath the curve on the surface     Area of a Wall  Find the area of one side of the wall standing perpendicularly on the curve , , and beneath the curve on the surface     Mass of a Wire (1)  Find the mass of a wire that lies along the curve , , if the density is     Mass of a Wire (2)  Find the mass of a thin wire lying along the curve , , if the density is     Mass of a Wire (3)  Find the mass of the same wire if the density is     Center of Mass of a Wire   A wire of density lies along the curve , . Find its center of mass. Then sketch the curve and center of mass together.      Here , , , and .  The center of mass is .    Center of Mass with Variable Density  Find the center of mass of a thin wire lying along the curve , , if the density is  Since , we get .     Line Integral with and  Evaluate , where is the parabola from the origin to     "
},
{
  "id": "def-line-integral",
  "level": "2",
  "url": "sec-line-integrals.html#def-line-integral",
  "type": "Definition",
  "number": "10.1.1",
  "title": "Line Integral.",
  "body": " Line Integral   The line integral of along is given by,    "
},
{
  "id": "subsec-line-integrals-definition-15",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-definition-15",
  "type": "Remark",
  "number": "10.1.2",
  "title": "",
  "body": " Sometimes, we use the more compact notations for a line integral,   "
},
{
  "id": "subsec-line-integrals-definition-16",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-definition-16",
  "type": "Remark",
  "number": "10.1.3",
  "title": "",
  "body": " Recall that a curve is smooth if it has a parametrization such that is continuous and for all in the interval of parametrization.  "
},
{
  "id": "subsec-line-integrals-definition-17",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-definition-17",
  "type": "Remark",
  "number": "10.1.4",
  "title": "",
  "body": " If is piecewise smooth, and is continuous on , then the line integral will exist, and will be equal to the sum of the line integrals along each smooth arc.  "
},
{
  "id": "thm-evaluating-line-integrals",
  "level": "2",
  "url": "sec-line-integrals.html#thm-evaluating-line-integrals",
  "type": "Theorem",
  "number": "10.1.5",
  "title": "",
  "body": "  Let the density function be continuous on . Then, the line integral of over is given by,    "
},
{
  "id": "subsec-evaluating-line-integrals-11",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-evaluating-line-integrals-11",
  "type": "Remark",
  "number": "10.1.6",
  "title": "",
  "body": " In fact, the value of the line integral is independent of the parametrization of , and its orientation. In other words, even if we traverse the curve in the opposite direction, the line integral will have the same value. This is unlike the standard , where reversing the limits of integration changes the sign of the integral. This is because the line integral is a sum of products of function values and arc length elements, and the arc length element is always positive, regardless of the direction of traversal.  "
},
{
  "id": "subsec-evaluating-line-integrals-12",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-evaluating-line-integrals-12",
  "type": "Remark",
  "number": "10.1.7",
  "title": "",
  "body": " The line integral is a generalization of the regular definite integral. In the special case where is the -axis from to , it can be parameterized by for , so . Then, the integral becomes,   This is just the usual definite integral of from to (labeling as ).  "
},
{
  "id": "subsec-line-integrals-examples-2",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-2",
  "type": "Checkpoint",
  "number": "10.1.8",
  "title": "True or False.",
  "body": " True or False  Determine whether each statement is true or false.  If a curve has a parametric description , where is the arc length, then True  "
},
{
  "id": "subsec-line-integrals-examples-3",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-3",
  "type": "Exercise Group",
  "number": "10.1.9",
  "title": "Line Integrals Along Given Paths (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Line Integrals Along Given Paths ( )  Evaluate the line integral along the given path .  , ,  , where is the quarter-circle ,  , ,  , where is the line segment ,  , where is the unit circle ,  , where is the line segment ,  , where is the curve ,  , where is the curve ,  , where is the curve ,  , ,  , ,  , where is the curve , , for  Find the line integral of along the curve ,  "
},
{
  "id": "subsec-line-integrals-examples-4",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-4",
  "type": "Exercise Group",
  "number": "10.1.10",
  "title": "Line Integrals in 3D (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Line Integrals in 3D ( )  Evaluate each line integral along the given path .  , ,  , ,  , where is the helix ,  , where is the circle ,  , where is the line segment from to  , where is parametrized by ,  , where is the straight-line segment , , , from to  , where is the straight-line segment , , , from to  along the curve ,  along the curve ,  over the straight-line segment from to  over the curve ,  , where is parametrized by ,  , ,  , ,  , where is the curve ,  , where is the semicircle ,  , where is parametrized by ,  "
},
{
  "id": "subsec-line-integrals-examples-5",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-5",
  "type": "Checkpoint",
  "number": "10.1.11",
  "title": "Two Paths for <span class=\"process-math\">\\(\\int_C x\\,ds\\)<\/span> (<span class=\"process-math\">\\(\\star\\)<\/span>).",
  "body": " Two Paths for ( )  Evaluate , where is  the straight-line segment , , from to  the parabolic curve , , from to  "
},
{
  "id": "subsec-line-integrals-examples-6",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-6",
  "type": "Exercise Group",
  "number": "10.1.12",
  "title": "Line Integrals on Various Curves (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Line Integrals on Various Curves ( )  Evaluate each line integral, where is the given curve.  , where is the line segment from the origin to  , is the right half of the circle  , is the line segment from to  , is the arc of the curve from to  , where is the circle of radius 4 centered at  , where is the portion of the ellipse in the first quadrant, oriented counterclockwise  "
},
{
  "id": "subsec-line-integrals-examples-7",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-7",
  "type": "Exercise Group",
  "number": "10.1.13",
  "title": "Integrating Functions Over Curves (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Integrating Functions Over Curves ( )  Integrate over the given curve .  , ,  , from to  , in the first quadrant from to  , in the first quadrant from to  Find the line integral of along the curve ,  "
},
{
  "id": "subsec-line-integrals-examples-8",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-8",
  "type": "Checkpoint",
  "number": "10.1.14",
  "title": "Two Paths for <span class=\"process-math\">\\(\\int_C \\sqrt{x+2y}\\,ds\\)<\/span> (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Two Paths for ( )  Evaluate , where is  the straight-line segment , , from to  , where is the line segment from to and is the line segment from to  "
},
{
  "id": "subsec-line-integrals-examples-9",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-9",
  "type": "Exercise Group",
  "number": "10.1.15",
  "title": "Scalar Line Integrals (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " Scalar Line Integrals ( )  Evaluate each scalar line integral.  , where is the line segment from to  , where is the line segment from to  , where is the curve ,  , where is the line segment from to followed by the line segment from to  , where is the line segment from to  , where is the line segment from to followed by the line segment from to  , is the line segment from to  , is the line segment from to  "
},
{
  "id": "subsec-line-integrals-examples-10",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-10",
  "type": "Exercise Group",
  "number": "10.1.16",
  "title": "<span class=\"process-math\">\\(\\int_C (x^2+y^2)\\,ds\\)<\/span> for Various Paths (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " for Various Paths ( )  Evaluate for each path .  : line segment from to ,  : line segment from to ,  : counterclockwise around the circle from to ,  : counterclockwise around the circle from to ,  "
},
{
  "id": "subsec-line-integrals-examples-11",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-11",
  "type": "Exercise Group",
  "number": "10.1.17",
  "title": "<span class=\"process-math\">\\(\\int_C \\brac{2x+3\\sqrt{y}}\\,ds\\)<\/span> for Various Paths (<span class=\"process-math\">\\(\\star\\star\\)<\/span>).",
  "body": " for Various Paths ( )  Evaluate for each path .  : line segments from to and to , ; ,  : line segments from to and to , ; ,  : counterclockwise around the triangle with vertices , , and , ; , ; ,  : counterclockwise around the square with vertices , , , and , ; , ; , ; ,  "
},
{
  "id": "subsec-line-integrals-examples-12",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-12",
  "type": "Checkpoint",
  "number": "10.1.18",
  "title": "Triangular Path in 3D (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Triangular Path in 3D ( )   Evaluate for the path shown in the figure.      Use the three line segments , , ; , ; , .   "
},
{
  "id": "subsec-line-integrals-examples-13",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-13",
  "type": "Checkpoint",
  "number": "10.1.19",
  "title": "Triangular Path in 3D, Part 2 (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Triangular Path in 3D, Part 2 ( )   Evaluate for the path shown in the figure.      Use the three line segments , , ; , ; , .   "
},
{
  "id": "subsec-line-integrals-examples-14",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-14",
  "type": "Checkpoint",
  "number": "10.1.20",
  "title": "Piecewise Path <span class=\"process-math\">\\(C_1 \\cup C_2\\)<\/span> (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Piecewise Path ( )   Integrate over the path followed by from to , where , , and , .      Use .   "
},
{
  "id": "subsec-line-integrals-examples-15",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-15",
  "type": "Checkpoint",
  "number": "10.1.21",
  "title": "Piecewise Path <span class=\"process-math\">\\(C_1 \\cup C_2 \\cup C_3\\)<\/span> (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Piecewise Path ( )   Integrate over the path followed by followed by from to , where , , , , and , .      Use .   "
},
{
  "id": "subsec-line-integrals-examples-16",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-examples-16",
  "type": "Checkpoint",
  "number": "10.1.22",
  "title": "Closed Curve with Parabola and Line (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Closed Curve with Parabola and Line ( )   Evaluate , where is given in the accompanying figure.      Add the integrals over the line segment and the parabola .   "
},
{
  "id": "subsec-line-integrals-advanced-2",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-advanced-2",
  "type": "Checkpoint",
  "number": "10.1.23",
  "title": "Integral Over a Diagonal Line (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Integral Over a Diagonal Line ( )  Integrate over the path ,   "
},
{
  "id": "subsec-line-integrals-advanced-3",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-advanced-3",
  "type": "Checkpoint",
  "number": "10.1.24",
  "title": "Integral Over a Circle in the <span class=\"process-math\">\\(yz\\)<\/span>-Plane (<span class=\"process-math\">\\(\\star\\star\\star\\)<\/span>).",
  "body": " Integral Over a Circle in the -Plane ( )  Integrate over the circle ,   "
},
{
  "id": "subsec-line-integrals-advanced-4",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-advanced-4",
  "type": "Checkpoint",
  "number": "10.1.25",
  "title": "Integral Over a Square Path (<span class=\"process-math\">\\(\\star\\star\\star\\star\\)<\/span>).",
  "body": " Integral Over a Square Path ( )   Evaluate , where is given in the accompanying figure.      Split the square into its four sides and add the four scalar line integrals.   "
},
{
  "id": "subsec-line-integrals-advanced-5",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-advanced-5",
  "type": "Exercise Group",
  "number": "10.1.26",
  "title": "Technology-Assisted Line Integrals (<span class=\"process-math\">\\(\\star\\star\\star\\star\\)<\/span>).",
  "body": " Technology-Assisted Line Integrals ( )  Evaluate each line integral with respect to arc length, using technology.  , where has parametric equations , , ,  , where has parametric equations , , ,  , where has parametric equations , , ,  , where is the curve with parametric equations , , ,  "
},
{
  "id": "subsec-line-integrals-applications-2",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-2",
  "type": "Exercise Group",
  "number": "10.1.27",
  "title": "Mass of a Spring.",
  "body": " Mass of a Spring  Find the total mass of a spring with density in the shape of the circular helix , .    "
},
{
  "id": "subsec-line-integrals-applications-3",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-3",
  "type": "Checkpoint",
  "number": "10.1.28",
  "title": "Mass of a Helix Spring.",
  "body": " Mass of a Helix Spring  Find the total mass of a spring in the shape of the helix , , with density   "
},
{
  "id": "subsec-line-integrals-applications-4",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-4",
  "type": "Exercise Group",
  "number": "10.1.29",
  "title": "Mass of a Wire.",
  "body": " Mass of a Wire  Find the total mass of the wire with density whose shape is modeled by .  , ,  , ,  , , ( )  , , ( )  , ,  "
},
{
  "id": "subsec-line-integrals-applications-5",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-5",
  "type": "Exercise Group",
  "number": "10.1.30",
  "title": "Mass and Center of Mass.",
  "body": " Mass and Center of Mass  Find the mass and center of mass of each wire.  A thin wire is bent into the shape of a semicircle , . If the linear density is a constant , find the mass and center of mass of the wire , center of mass  A thin wire has the shape of the first-quadrant part of the circle with center at the origin and radius . If the density function is , find the mass and center of mass of the wire , center of mass  Find the mass and center of mass of a wire in the shape of the helix , , , , if the density at any point is equal to the square of the distance from the origin , center of mass  "
},
{
  "id": "subsec-line-integrals-applications-6",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-6",
  "type": "Checkpoint",
  "number": "10.1.31",
  "title": "Center of Mass Formulas.",
  "body": " Center of Mass Formulas   Write the formulas for the center of mass of a thin wire in the shape of a space curve if the wire has density function , , ,  Find the center of mass of a wire in the shape of the helix , , , , if the density is a constant  "
},
{
  "id": "subsec-line-integrals-applications-7",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-7",
  "type": "Checkpoint",
  "number": "10.1.32",
  "title": "Painting a Circular Fence.",
  "body": " Painting a Circular Fence  The base of a circular fence with radius 10 m is given by , . The height of the fence at position is given by the function , so the height varies from 3 m to 5 m. Suppose that 1 L of paint covers 100 m . Sketch the fence and determine how much paint is required to paint both sides of the fence.  Total area m , so the paint required is L L.  "
},
{
  "id": "subsec-line-integrals-applications-8",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-8",
  "type": "Checkpoint",
  "number": "10.1.33",
  "title": "Area of a Winding Wall.",
  "body": " Area of a Winding Wall  Find the area of one side of the winding wall standing perpendicularly on the curve , , and beneath the curve on the surface   "
},
{
  "id": "subsec-line-integrals-applications-9",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-9",
  "type": "Checkpoint",
  "number": "10.1.34",
  "title": "Area of a Wall.",
  "body": " Area of a Wall  Find the area of one side of the wall standing perpendicularly on the curve , , and beneath the curve on the surface   "
},
{
  "id": "subsec-line-integrals-applications-10",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-10",
  "type": "Checkpoint",
  "number": "10.1.35",
  "title": "Mass of a Wire (1).",
  "body": " Mass of a Wire (1)  Find the mass of a wire that lies along the curve , , if the density is   "
},
{
  "id": "subsec-line-integrals-applications-11",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-11",
  "type": "Checkpoint",
  "number": "10.1.36",
  "title": "Mass of a Wire (2).",
  "body": " Mass of a Wire (2)  Find the mass of a thin wire lying along the curve , , if the density is   "
},
{
  "id": "subsec-line-integrals-applications-12",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-12",
  "type": "Checkpoint",
  "number": "10.1.37",
  "title": "Mass of a Wire (3).",
  "body": " Mass of a Wire (3)  Find the mass of the same wire if the density is   "
},
{
  "id": "subsec-line-integrals-applications-13",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-13",
  "type": "Checkpoint",
  "number": "10.1.38",
  "title": "Center of Mass of a Wire.",
  "body": " Center of Mass of a Wire   A wire of density lies along the curve , . Find its center of mass. Then sketch the curve and center of mass together.      Here , , , and .  The center of mass is .  "
},
{
  "id": "subsec-line-integrals-applications-14",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-14",
  "type": "Checkpoint",
  "number": "10.1.39",
  "title": "Center of Mass with Variable Density.",
  "body": " Center of Mass with Variable Density  Find the center of mass of a thin wire lying along the curve , , if the density is  Since , we get .   "
},
{
  "id": "subsec-line-integrals-applications-15",
  "level": "2",
  "url": "sec-line-integrals.html#subsec-line-integrals-applications-15",
  "type": "Checkpoint",
  "number": "10.1.40",
  "title": "Line Integral with <span class=\"process-math\">\\(dx\\)<\/span> and <span class=\"process-math\">\\(dy\\)<\/span>.",
  "body": " Line Integral with and  Evaluate , where is the parabola from the origin to   "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
