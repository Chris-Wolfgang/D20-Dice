using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using Xunit;
// ReSharper disable RedundantArgumentDefaultValue — explicit `Die(6)` spells out the side count each test is about.

namespace Wolfgang.D20.Tests.Unit;

public class DieTests
{
    [Fact]
    public void Constructor_when_sideCount_is_not_specified_defaults_to_6()
    {
        // Arrange & Act
        var die = new Die();

        // Assert
        Assert.Equal(6, die.SideCount);
    }



    [Theory]
    [InlineData(2)]
    [InlineData(10)]
    [InlineData(20)]
    public void Constructor_when_sideCount_is_given_stores_it(int sideCount)
    {
        // Arrange & Act
        var die = new Die(sideCount);

        // Assert
        Assert.Equal(sideCount, die.SideCount);
    }



    [Theory]
    [InlineData(0)]
    [InlineData(1)]
    [InlineData(-1)]
    public void Constructor_when_sideCount_is_less_than_2_throws_ArgumentOutOfRangeException(int sideCount)
    {
        // Arrange & Act & Assert
        Assert.Throws<ArgumentOutOfRangeException>(() => new Die(sideCount));
    }



    [Fact]
    public void MinValue_is_always_1()
    {
        // Arrange & Act
        var die = new Die(20);

        // Assert
        Assert.Equal(1, die.MinValue);
    }



    [Theory]
    [InlineData(2)]
    [InlineData(6)]
    [InlineData(20)]
    public void MaxValue_equals_SideCount(int sideCount)
    {
        // Arrange & Act
        var die = new Die(sideCount);

        // Assert
        Assert.Equal(sideCount, die.MaxValue);
    }



    [Fact]
    public void Roll_when_default_die_returns_value_within_bounds()
    {
        // Arrange
        var die = new Die();

        // Act
        var result = die.Roll();

        // Assert
        Assert.InRange(result, die.MinValue, die.MaxValue);
    }



    [Fact]
    public void Roll_when_SideCount_is_int_MaxValue_returns_value_within_bounds()
    {
        // Arrange
        var die = new Die(int.MaxValue);

        // Act
        var result = die.Roll();

        // Assert
        Assert.InRange(result, 1, int.MaxValue);
    }



    [Fact]
    public void Roll_when_d6_produces_values_including_min_and_max()
    {
        // Arrange — roll enough times to statistically guarantee a 1 and a 6
        var die = new Die(6);
        var results = new HashSet<int>();

        // Act
        for (var i = 0; i < 1000; i++)
        {
            results.Add(die.Roll());
        }

        // Assert
        Assert.Contains(1, results);
        Assert.Contains(6, results);
    }



    [Fact]
    public void Roll_when_called_concurrently_stays_random_and_within_bounds()
    {
        // Arrange - every Roll on net462 / netstandard2.0 goes through one shared System.Random, which is
        // not thread-safe; the lock around it is what this test guards. (The net8.0+ builds of the
        // library use Random.Shared, which is thread-safe by contract, so the test simply passes there;
        // the net5.0 - net7.0 test runs reference the netstandard2.0 build and exercise the lock.)
        var die = new Die(6);

        // Act
        var tail = RollUnderContention(die.Roll, die.MinValue, die.MaxValue, out var outOfRange);

        // Assert
        Assert.Equal(0, outOfRange);
        Assert.All(tail, roll => Assert.InRange(roll, die.MinValue, die.MaxValue));
        // A System.Random corrupted by concurrent use returns its minimum forever. 100 identical d6
        // rolls from a healthy die have probability 6^-99, so a single-valued tail means it is stuck.
        Assert.True(tail.Distinct().Count() > 1, "Roll() is stuck on one value after concurrent use.");
    }



    /// <summary>
    /// Calls <paramref name="roll"/> from several threads started together, then returns 100 further
    /// results taken on the calling thread. Results produced during the contention are checked against
    /// [<paramref name="minValue"/>, <paramref name="maxValue"/>] and the violations counted in
    /// <paramref name="outOfRangeCount"/>. The tail is for the real failure mode: a shared
    /// <see cref="Random"/> whose state is corrupted by concurrent use settles on returning its minimum
    /// forever, which stays in range but is no longer random. Measured on net462 without the lock in
    /// <c>Die.Roll</c>: 8 threads x 100,000 rolls left the instance stuck in 9 of 10 trials, and
    /// 8 x 500,000 in 10 of 10.
    /// </summary>
    internal static int[] RollUnderContention(Func<int> roll, int minValue, int maxValue, out int outOfRangeCount)
    {
        const int threadCount = 8;
        const int rollsPerThread = 250_000;
        const int tailLength = 100;
        var outOfRange = 0;
        // Disposed in the finally only after every thread has been joined, so no thread can still be
        // waiting on it; a `using var` here reads as disposing the captured event in the outer scope.
        var start = new ManualResetEventSlim(false);
        try
        {
            var threads = new Thread[threadCount];
            for (var t = 0; t < threadCount; t++)
            {
                threads[t] = new Thread(() =>
                {
                    // ReSharper disable once AccessToDisposedClosure — `start` is disposed only in the finally below, after every thread has been joined.
                    start.Wait();
                    for (var i = 0; i < rollsPerThread; i++)
                    {
                        var result = roll();
                        if (result < minValue || result > maxValue)
                        {
                            Interlocked.Increment(ref outOfRange);
                        }
                    }
                });
                threads[t].Start();
            }

            // Release every thread at once so the rolls genuinely overlap.
            start.Set();
            foreach (var thread in threads)
            {
                thread.Join();
            }
        }
        finally
        {
            start.Dispose();
        }

        outOfRangeCount = outOfRange;
        var tail = new int[tailLength];
        for (var i = 0; i < tailLength; i++)
        {
            tail[i] = roll();
        }
        return tail;
    }



    [Fact]
    public void RollUnderContention_when_roll_is_out_of_range_counts_every_contended_result()
    {
        // Arrange
        // A stand-in roll that is always above the range, so every call made under contention is a
        // violation. Without this the counting branch only runs when Die.Roll is broken.
        Func<int> roll = () => 7;

        // Act
        RollUnderContention(roll, 1, 6, out var outOfRange);

        // Assert
        Assert.Equal(8 * 250_000, outOfRange);
    }



    [Theory]
    [InlineData(2, "d2")]
    [InlineData(6, "d6")]
    [InlineData(20, "d20")]
    public void ToString_returns_value_in_die_notation(int sideCount, string expected)
    {
        // Arrange
        var die = new Die(sideCount);

        // Act
        var actual = die.ToString();

        // Assert
        Assert.Equal(expected, actual);
    }



    [Fact]
    public void Equals_when_SideCount_matches_returns_true()
    {
        // Arrange
        var die1 = new Die(6);
        var die2 = new Die(6);

        // Act & Assert
        Assert.Equal(die1, die2);
    }



    [Fact]
    public void Equals_when_SideCount_differs_returns_false()
    {
        // Arrange
        var die1 = new Die(6);
        var die2 = new Die(8);

        // Act & Assert
        Assert.NotEqual(die1, die2);
    }



    [Fact]
    public void Equals_when_other_Die_is_null_returns_false()
    {
        var die = new Die(6);
        Die? other = null;

#pragma warning disable CA1508 // Avoid dead conditional code
        Assert.False(die.Equals(other));
#pragma warning restore CA1508 // Avoid dead conditional code
    }



    [Fact]
    public void Equals_when_other_Die_is_the_same_reference_returns_true()
    {
        var die = new Die(6);
        Assert.True(die.Equals(die));
    }



    [Fact]
    public void Equals_when_other_object_is_null_returns_false()
    {
        var die = new Die(6);
        object? other = null;
#pragma warning disable CA1508 // Avoid dead conditional code
        Assert.False(die.Equals(other));
#pragma warning restore CA1508 // Avoid dead conditional code
    }



    [Fact]
    public void Equals_when_other_object_is_the_same_reference_returns_true()
    {
        var die = new Die(6);
        Assert.True(die.Equals((object)die));
    }



    [Fact]
    public void Equals_when_other_object_is_a_different_type_returns_false()
    {
        var die = new Die(6);
        var notDie = new { SideCount = 6 };
        Assert.False(die.Equals(notDie));
    }



    [Fact]
    public void Equals_when_other_object_is_an_equal_Die_returns_true()
    {
        var die1 = new Die(8);
        var die2 = new Die(8);
        Assert.True(die1.Equals((object)die2));
    }



    [Fact]
    public void GetHashCode_when_SideCount_matches_returns_the_same_value()
    {
        var die1 = new Die(6);
        var die2 = new Die(6);
        Assert.Equal(die1.GetHashCode(), die2.GetHashCode());
    }



    [Fact]
    public void GetHashCode_when_SideCount_differs_returns_different_hash_codes()
    {
        Assert.NotEqual(new Die(6).GetHashCode(), new Die(8).GetHashCode());
    }



    [Fact]
    public void Die_implements_IDie()
    {
        IDie die = new Die();
        Assert.NotNull(die);
        Assert.IsType<Die>(die);
    }



    [Fact]
    public void Die_implements_IEquatable_Die()
    {
        IEquatable<Die> die = new Die();
        Assert.NotNull(die);
        Assert.IsType<Die>(die);
    }
}
