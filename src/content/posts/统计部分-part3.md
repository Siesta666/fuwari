---
title: Notes of Thermal Dynamics and Statistic Mechanics-Part two
published: 2026-11-30
description: 热力学和统计物理笔记
tags:
  - 统计力学
category: 统计力学
draft: true
lang: zh-CN
---
教材参考：
- Statistical Physics of Particles  ——Kardar
- 热力学和统计物理学 ——林宗涵
- 热力学和统计物理学——汪志诚
- （参考）热力学与统计物理 ——刘川

# 系综理论

## 相空间

系综理论是用来描述平衡态统计物理的普遍理论，这个时候我们需要把一个系统当作是一个整体计算，而系综就是拥有某一些性质的系统的集合，首先我们要引入用来描述系统的理论——**相空间**。

在经典力学力学中，我们已经引入类似的理论，比如在 Lagrange 力学中我们引入了速度位形空间来描述系统的状态，使用 $(q_{i},\dot{q}_{i})$ 来确定系统的位置，后来在 Hamilton 力学中引入了相空间，使用 $(q_{i}, p_{i})$ 来描述系统的状态，在系综理论中，我们也可以使用相空间来描述系统，一个系统在某一个时刻的状态就是相空间中的一个点。

假设这个系统有 $N$ 个粒子，那么其相空间的自由度就是 $6N$，系统在相空间中的位置也会进行演化，演化轨迹遵守哈密顿方程：
$$
\frac{ \partial H }{ \partial p_{i} } = \dot{q}_{i};\quad \frac{ \partial H }{ \partial q_{i} }  = -  \dot{p}_{i}
$$
不同初值条件的系统的演化轨道是不同的，不同的轨道在相空间也不会相交，否则演化将会一样。

假设有 $N$ 个系统从不同的初始条件独自进行演化，这些系统就分布在整一个相空间中，其点分布构成了相空间的密度 $\rho(q_{i}, p_{i})$，考虑在 $(t, q_{i}, p_{i})$ 状态的系统有多少个，可以写成：
$$
\mathrm{d}N = \rho(t, q_{i},p_{i})\mathrm{d}^{3N}q_{i}\mathrm{d}^{3N}p_{i} = \rho(t, q_{i},p_{i})\mathrm{d}\Omega 
$$
$\mathrm{d}\Omega$ 是相空间的体积元，我们还有归一化要求：
$$
\int \rho(t, q_{i},p_{i})\mathrm{d}\Omega = N
$$
在经典力学的相空间理论有**刘维尔定理**，它指出了相空间是一种不可压缩流体，其密度不会随时间改变也就是：
$$
\frac{\mathrm{d}\rho}{\mathrm{d}t} = \frac{ \partial \rho  }{ \partial t }  + \{\rho,H \} = 0
$$
证明此处省略，相关内容可以去任意一本分析力学教材或者统计力学教材中找到。

从数学表示中，可以看出刘维尔定理是时间反演不变的，但是热力学第二定理告诉我们宏观热现象是有方向的，这说明刘维尔定理是一个完全由力学规律得出的结果，不涉及统计概念。

## 微正则系综

系综理论研究的是在一定宏观条件下的系统，于是我们需要规定系统的宏观性质，考虑一个孤立系统，那么固定的宏观参数是：粒子数 $N$ ，体积 $V$，能量 $E$。

前文讲到系综是一个具有这一类宏观性质的系统的集合，现实中，系统不可避免地和外界发生作用，使孤立系统不具有一个固定的能量 $E$ ，其能量可以在 $E \sim E+\Delta E$ 之间变化。对于宏观孤立系统，其表面的粒子数远小于内部粒子总数，因此与外界的相互作用是很弱的，即 $|\Delta E \ll E|$。

虽然在宏观上来看，能量改变 $\Delta E$ 是一个微小改变，但是这直接改变了系统的**微观状态（Microstate）**，这个过程十分复杂，我们不作讨论。当我们对系统进行观测得到宏观量，观测会持续一段时间，我们要求这个观测的时间是宏观短，微观长的，所谓宏观短是指：在测量时间内，系统的宏观量没有发生改变。所谓微观长是指：在测量时间内，系统的微观运动状态发生了明显的变化，因此我们可以定义出系综宏观量的**时间平均值**：
$$
\langle B \rangle_{t}  = \frac{1}{\tau}\int_{t_{0}}^{t_{0} + \tau} B \mathrm{d}t
$$
这个公式计算出的时间平均值应该等于给定宏观条件下，相应微观量在系统一切可能的微观状态上的平均值。但是这个公式难以用于实际的计算，因为我们没有办法真正去确定这样的 $\tau$

为了进一步计算系统的统计性质，玻尔兹曼引入了**遍历假设**，也就是说，在足够长的时间内，系统将会遍历一切可能的微观状态。但是这个假设无法从数学上得到证明，利用这个假设我们可以定义出系综平均值：
$$
\langle B \rangle_{e}  = \int \rho(q_{i}, p_{I}) \mathrm{d}\Omega B(q_{i}, p_{i})
$$
在遍历假设下，我们也可以得到**系综平均值应该等于时间平均值**。

接下来我们来讨论平衡的孤立系统，由于系统是平衡的，那么其概率分布不会显含时间，于是有：
$$
\frac{ \partial \rho }{ \partial t }  = 0
$$
也就是：
$$
\{ \rho, H\} = 0
$$
易知如果 $\rho$ 可以表示成 $H$ 的函数，那么就会满足对易关系，另外，我们需要让 $\rho(H)$ 在 $E < H < E+\Delta E$ 上是一个常数，否则如果系统发生微观状态的改变，那么系综分布函数就会改变，这不符合平衡系统的假设，于是我们就需要让系综分布函数在两个能量曲面之内是常数，即：
$$
\left \{ \begin{aligned}
&\rho(q_{i} , p_{i} )  = \mathrm{const} \quad  E < H < E + \Delta E \\
&\rho(q_i, p_{i}) = 0 \quad  \quad \quad  otherwise
\end{aligned} \right .
$$
上式意味微观状态在两个能量曲面中是等概率分布的，也就是**等概率原理**，等概率原理也可以使用量子理论表示出来：

在**量子理论**中，$\mathrm{d}\Omega$ 代表相图中的一个体积元，根据海森堡不确定性原理 $\Delta q \Delta p \sim h$ 我们近似认为在相图上的一个体积元内有很多微观状态，而这些微观状态在相图中又表示为一个一个的方格，其体积是 $h^{r}$ ，其中 $r$ 是自由度，于是我们就可以表示出能量曲面之间的总微观状态数：
$$
\Omega =  \frac{1}{N! h^{Nr}}\int \mathrm{d}\Omega
$$
其中 $\mathrm{d}\Omega$ 可以看作是 $\mathrm{d}^{Nr}q_{i}\mathrm{d}^{Nr}p_{i}$，此处我们需要除以 $N!$ 这是**量子理论粒子全同性**要求的，当我们交换任意两个全同粒子，微观状态并没有发生改变，于是我们需要除去全排列因子 $N!$ ，引入全同性，我们也解决了**吉布斯佯谬**：根据熵是广延量的要求，两种相同的气体混合不会带来额外熵增，但是如果我们使用经典统计理论去计算熵增，就会发现有一个额外熵增 $\delta S = Nk\ln 2$，这是因为经典统计理论认为每一个粒子都是可以分辨的，但是事实上，量子理论中全同粒子不可分辨，这也就从根源上解决了这个有佯谬。

### 热力学公式

微正则系统的总**微观状态**数为：
$$
\Omega =  \frac{1}{N! h^{Nr}}\int \mathrm{d}\Omega
$$
考虑一个孤立系统 $A$，其由两个系统组成 $A_{1}, A_{2}$，这两个系统可以交换能量，但是不可以交换粒子和改变体积。那么总微观状态数就可以写成两者的乘积：
$$
\Omega_{A} = \Omega_{A_{1}}\Omega _{A_{2}}
$$
由于 $A$ 是一个孤立系统，总能量守恒，并且两个子系统的体积和粒子数都没有办法改变，于是总微观状态数只和子系统之间的**能量分配关系**有关，可以写成：
$$
\Omega_{A} = \Omega(E_{1}) \Omega(E-E_{1})
$$
根据等概率原理，微观状态数更多的系统有更高的概率出现，我们需要找到一种能量分布让系统的微观状态数取到极大值，并且如果这个极大值十分的陡，那么就可以认为所有系统都处于这种能量分布（后面我们可以在涨落中看到这个结论）。
$$
\frac{ \partial \Omega_{A} }{ \partial E_{1} } = 0 
$$
得到：
$$
\frac{ \partial \ln\Omega_{1} }{ \partial E_{1} } = \frac{ \partial \ln\Omega_{2} }{ \partial E_{2} } 
$$
我们利用 $\beta$ 来表示这个导数：
$$
\beta = \frac{ \partial \ln\Omega_{1} }{ \partial E_{1} } = \frac{ \partial \ln\Omega_{2} }{ \partial E_{2} } 
$$
热力学中我们也有类似的结果，在计算两个热力学系统之间达到平衡的条件时，不考虑体积和粒子数时，要求两个系统的温度相同：
$$
\frac{ \partial S_{1} }{ \partial U_{1} } = \frac{ \partial S_{2} }{ \partial U_{2} }  
$$
那么比较可以得到 $\beta \propto \frac{1}{T}$，设比例常数为 $k$，于是有了：
$$
\beta  = \frac{1}{kT}
$$
另外可以直接得到：
$$
S_{1} = k\ln \Omega_{1}
$$
这就是**玻尔兹曼关系**。如果系统的体积和粒子数也可以发生改变，那么我们可以做类似的处理：先对变量求偏导数，然后再得到极值条件，设参数，与开系热力学方程比较，得到平衡条件。

开系的热力学公式为：
$$
\mathrm{d}S = \frac{\mathrm{d}U}{T} + \frac{p}{T}\mathrm{d}V - \frac{\mu}{T}\mathrm{d}N
$$
使用玻尔兹曼关系，做比较可以得到：
$$
\alpha = \frac{ \partial \ln \Omega_{1} }{ \partial N }  = -\frac{\mu}{kT };\quad \gamma = \frac{ \partial \ln \Omega_{1} }{ \partial V }  = \frac{p}{kT}
$$
这也说明两个系统的**热动平衡条件**：
$$
T_{1} = T_{2}; \quad \mu_{1} = \mu_{2}; \quad p_{1} = p_{2}
$$
可以发现 $\ln \Omega = N \ln V + C$，这可以认为 $N$ 个粒子在 $V$ 空间中，微观状态数首先与粒子的个数有幂次关系，其次单个粒子的微观状态和空间体积成正比，于是就有了：$\Omega \propto V^N$，将这个关系代入理想气体状态方程，可以得到：
$$
\frac{p}{kT} = \frac{N}{V} \to pV = NkT
$$
于是可以得到我们此前预设的比例系数 $k$ 实际上就是**玻尔兹曼常数**，这个关系实际上也可以从熵的定义上得到。

另外我们也可以在量子情况的经典极限中求出微正则系统的总微观状态数目：
$$
\Omega = \frac{1}{N!h^{3N}}\int \mathrm{d}^{3N}q\mathrm{d}^{3N}p
$$
其中 $q$ 与能量无关，可以直接积分得到：
$$
\Omega = \frac{V^N}{N!h^{3N}}\int \mathrm{d}^{3N}p
$$
这个积分需要使用高维球的体积公式，因为 $H = \frac{1}{2m}\left( \sum p_{i}^2 \right)$，将 $H$ 看作是高维球的半径，高维空间的基底是 $p_{i}$，我们要求的是在 $E<H<E + \Delta E$ 这个球层内的积分，这里不做展开。最后计算出微观状态的个数，求对数可以得到熵。

:::note
在热力学中，我们将熵认为是内能、体积、粒子数的特征函数，事实上，当我们在微正则系统中求出了微观状态数（或者说是熵）也就相当于求出了整一个系统的热力学性质，说明从理论出发的系综理论和从实验建立的热力学也是自洽的。
:::

## 正则系统和巨正则系统

微正则系统规定了系统的能量、体积、粒子数不变，但是实际操作中，我们通常会遇到温度、体积、粒子数确定的系统，这就是**正则系统**

正则系统的能量可以改变，但温度不变，于是可以将正则系统设想成正和一个大热源接触，两者温度相同且恒定，但是正则系统可以从大热源中得到或者损失能量，正则系统与大热源构成一个**孤立**系统，两者总能量不变，从微正则系统的推导中我们可以得到：孤立系统的总微观状态数只和子系统的能量分布情况有关，当正则系统处于 $E_{1}$ 能级的某一个微观状态 $s$ 时，大热源可以处于 $E_{0}-E_{1}$ 的任何一个微观状态中，根据**等概率原理**，正则系统处于微观状态 $s$ 的概率正比于大热源 $E_{0} -E_{1}$ 能级的微观状态数：
$$
\rho_{s} \propto \Omega_{2}(E_{0} - E_{1})
$$
根据微正则系统的理论，可以将 $\Omega_{2}$ 展开成：
$$
\ln \Omega_{2}(E_{0}-E_{1}) = \ln \Omega(E_{0}) - \frac{ \partial \ln \Omega_{2} }{ \partial E } E_{1} = \ln \Omega_{2}(E_{0}) -\beta E_{1}
$$
可以将 $\rho_{s}$ 写成：
$$
\rho_{s} \propto e^{-\beta E_{s}}
$$
由概率的归一化得到：
$$
\rho_{s} = \frac{1}{Z}e^{-\beta E_{s}}
$$
其中 $Z$ 就是正则系统的**配分函数**（注意这里的求和是对于所有能级上的所有微观状态求和）：
$$
Z = \sum e^{-\beta E_{s}}
$$
如果使用**简并度**表示，就是：
$$
Z = \sum g_{i}e^{-\beta E_{i}}
$$
如果使用经典表达式，简并度可以表示成：
$$
g_{i} = \frac{\mathrm{d}\Omega}{N!h^{Nr}}
$$
那么配分函数可以写成：
$$
Z = \frac{1}{N! h^{Nr}}\int e^{-\beta E} \mathrm{d}\Omega
$$
如果粒子数不定，那么系统就变成了**巨正则系统**，仿照正则系统的处理，可以得到：
$$
\rho_{s} \propto e^{-\beta E_{s} - \alpha N_{s}}
$$
归一化系数称为**巨配分函数**：
$$
\Xi = \sum e^{-\beta E_{s} - \alpha N_{s}}
$$
$\alpha$ 的数值由上一节给出：
$$
\alpha = -\frac{\mu}{kT}
$$
## 正则系统和巨正则系统的热力学公式

配分函数本身没有物理意义，只是一种归一化系数，但是其偏导数有很多意义，这就像是矩母函数。先讨论**正则系统的配分函数**：
$$
Z = \sum e^{-\beta E_{s}}
$$
可以得到：
$$
\langle U \rangle  = -\frac{ \partial \ln Z }{ \partial \beta } 
$$
记广义力为 $Y_{i}$ ，由功能关系可以得到：
$$
\mathrm{d}U = \mathrm{d}Q + Y_{i}\mathrm{d}y_{i}
$$
于是有 $\frac{ \partial E }{ \partial y_{i} } = Y_{i}$，根据求导的链式法则，写出：
$$
\langle Y_{i} \rangle = - \frac{1}{ \beta} \frac{ \partial \ln Z }{ \partial y_{i} } 
$$
写出 $\mathrm{d}Q$ （过程量）的表达式，我们需要给它一个积分因子，让其成为一个可积量，经验证，积分因子就是 $\beta$ ：
$$
\mathrm{d}Q = \mathrm{d}U - Y_{i}\mathrm{d}y_{i} = -\mathrm{d}\left( \frac{ \partial \ln Z }{ \partial \beta }  \right) +\frac{1}{\beta}\frac{ \partial \ln Z }{ \partial y_{i} } \mathrm{d}y_{i}
$$
$$
\beta \mathrm{d}Q = \frac{ \partial \ln Z }{ \partial y_{i} } \mathrm{d}y_{i} - \beta \mathrm{d}\left( \frac{ \partial \ln Z }{ \partial \beta }  \right) = \frac{ \partial \ln Z }{ \partial y_{i} } \mathrm{d}y_{i}  + \frac{ \partial \ln Z }{ \partial \beta } \mathrm{d}\beta - \mathrm{d}\left( \beta \frac{ \partial \ln Z }{ \partial \beta }  \right) = \mathrm{d}\left( \ln Z - \beta \frac{ \partial \ln Z }{ \partial \beta }  \right)
$$
代入 $\beta$ 就可写出熵的表达式：
$$
S = k\left( \ln Z - \beta \frac{ \partial \ln Z }{ \partial \beta }  \right)
$$
配分函数和**自由能**有很简单的关系:
$$
F = U - TS = -kT\ln Z
$$
而自由能是温度、体积、粒子数的特征函数，所以求出配分函数也就相当于求出了整一个正则系统的热力学性质。

另外还有一个关于涨落的性质，前面已经得到 $E$ 的平均值，那么正则系统的能量也会存在一定的涨落，我们使用方差 $\langle (E - \bar{E})^2 \rangle$ 来描述涨落的大小，那么可以写出：
$$
\frac{ \partial \langle E \rangle  }{ \partial \beta }  = - \langle (E - \bar{E})^2 \rangle 
$$
代入 $\beta = \frac{1}{kT}$ 可以写出相对涨落：
$$
\frac{\langle (E - \bar{E})^2 \rangle}{E^2} = \frac{kT^2C_{V}}{E^2}
$$
由于 $E \propto N^2$ ，那么可以看出，对于一般的正则系统（粒子数很多）能量的相对涨落很小。

对于巨正则系统，求热力学函数的方法大同小异，我们只需要再关注粒子数对于系统的影响就可以了，那么同理写出：
$$
E = -\frac{ \partial \ln \Xi }{ \partial \beta } ;\quad N = -\frac{ \partial \ln \Xi }{ \partial \alpha } ;\quad Y = -\frac{1}{\beta}\frac{ \partial \ln \Xi }{ \partial y_{i} } 
$$
熵也使用相同的方法写出：
$$
S = k\left( \ln \Xi - \beta \frac{ \partial \ln \Xi }{ \partial \beta }  - \alpha \frac{ \partial \ln \Xi }{ \partial \alpha }  \right)
$$
也可以写出粒子数的涨落：
$$
\frac{\langle (N - \bar{N})^{2} \rangle }{N^{2}} = -\frac{\frac{ \partial \bar{N} }{ \partial \alpha }}{N^{2}} ; \quad \alpha = -\frac{\mu}{kT}
$$
可以化简：
$$
 -\frac{\frac{ \partial \bar{N} }{ \partial \alpha }}{N^{2}} = \frac{kT}{N^{2}} \frac{ \partial \bar{N} }{ \partial \mu } 
$$
利用自由能的表达式：
$$
\mathrm{d}G = -S\mathrm{d}T + V\mathrm{d}p + \mu \mathrm{d}N = \mathrm{d}(\bar{N}\mu) = -(\bar{N}s)\mathrm{d}T + (\bar{N}v)\mathrm{d}p + \mu \mathrm{d}N
$$
可以看出来：
$$
\mathrm{d}\mu = v\mathrm{d}p - s \mathrm{d}T
$$
也就是：
$$
\frac{ \partial \mu }{ \partial v } = v\frac{ \partial p }{ \partial v } = \frac{ \partial \mu }{ \partial \frac{V}{N} } = -\frac{N^{2}}{V}\frac{ \partial \mu }{ \partial N } 
$$
最后得到粒子数的涨落表达式：
$$
\frac{\langle (N - \bar{N})^{2} \rangle }{N^{2}}  = -\frac{kT}{V} \frac{1}{v}\frac{ \partial v }{ \partial p } = \frac{kT}{V}\kappa_{T}
$$
我们可以看出这里的所有热力学公式都是和热力学自洽的，这些都来自于我们在微正则系统中作出的假设——**等概率原理**，正则系统和巨正则系统都是微正则系统的推广和应用。